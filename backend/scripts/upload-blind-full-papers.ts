import ExcelJS from "exceljs";
import { readdir } from "fs/promises";
import path from "path";

interface CliOptions {
  apply: boolean;
  mapOnly: boolean;
  skipOpenRounds: boolean;
  onlySeqs: Set<number> | null;
  apiBase: string;
  dirPath: string;
  excelPath: string;
}

interface ExcelSubmissionRow {
  seq: number;
  programCode: string;
  submissionId: string;
  authorName: string;
  exportedStatus: string;
  expectedPdfName: string;
}

interface MatchedBlindFile extends ExcelSubmissionRow {
  fileName: string;
  filePath: string;
  nameDiffersFromExcel: boolean;
}

interface WorkflowRound {
  id: string;
  roundNumber: number;
  reviewType: "abstract" | "full_paper";
  status: string;
  blindFileUrl: string | null;
  blindFileAvailable: boolean;
}

interface WorkflowResponse {
  submission: { id: string; status: string };
  currentRound: WorkflowRound | null;
  rounds: WorkflowRound[];
}

type PlanAction =
  | { kind: "CREATE_AND_UPLOAD"; detail: string; nextRound: number }
  | { kind: "UPLOAD_TO_OPEN_ROUND"; detail: string; roundId: string; roundNumber: number }
  | { kind: "SKIP"; reason: string; detail: string };

interface ApiEnvelope<T> {
  success: boolean;
  data?: T;
  error?: { code?: string; message?: string } | string;
  message?: string;
}

const REPO_ROOT = path.resolve(import.meta.dir, "../..");
const DEFAULT_API_BASE = "https://technopark.kmutnb.ac.th/envicon2026/api";
const SUPPORTED_EXTS = new Set([".pdf", ".doc", ".docx"]);

function parseCliArgs(argv: string[]): CliOptions {
  const options: CliOptions = {
    apply: false,
    mapOnly: false,
    skipOpenRounds: false,
    onlySeqs: null,
    apiBase: (process.env.API_BASE || DEFAULT_API_BASE).replace(/\/+$/, ""),
    dirPath: path.join(REPO_ROOT, "full-paper-blind"),
    excelPath: path.join(REPO_ROOT, "full-paper-export/summary_report.xlsx"),
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]!;
    if (arg === "--apply") {
      options.apply = true;
    } else if (arg === "--map-only") {
      options.mapOnly = true;
    } else if (arg === "--skip-open-rounds") {
      options.skipOpenRounds = true;
    } else if (arg === "--only") {
      const raw = argv[++i];
      if (!raw) throw new Error("--only requires comma-separated sequence numbers");
      const seqs = raw
        .split(",")
        .map((s) => Number(s.trim()))
        .filter((n) => Number.isInteger(n) && n > 0);
      if (!seqs.length) throw new Error(`Invalid --only value: ${raw}`);
      options.onlySeqs = new Set(seqs);
    } else if (arg === "--api") {
      const raw = argv[++i];
      if (!raw) throw new Error("--api requires a URL");
      options.apiBase = raw.replace(/\/+$/, "");
    } else if (arg === "--dir") {
      const raw = argv[++i];
      if (!raw) throw new Error("--dir requires a path");
      options.dirPath = path.resolve(raw);
    } else if (arg === "--excel") {
      const raw = argv[++i];
      if (!raw) throw new Error("--excel requires a path");
      options.excelPath = path.resolve(raw);
    } else if (arg === "--help" || arg === "-h") {
      printUsage();
      process.exit(0);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return options;
}

function printUsage(): void {
  console.log(`Usage: bun run scripts/upload-blind-full-papers.ts [options]

Options:
  --map-only           Parse Excel and match blind files locally without API calls
  --apply              Execute POST requests (default is dry-run with GET only)
  --skip-open-rounds   Skip rounds already open in assigning status without blind file
  --only <1,2,...>     Filter by sequence numbers from summary_report.xlsx
  --api <url>          Override API base URL (default: ${DEFAULT_API_BASE})
  --dir <path>         Override blind files directory
  --excel <path>       Override summary_report.xlsx path

Auth environment variables (required unless --map-only):
  ADMIN_TOKEN                    Admin JWT bearer token
  or ADMIN_EMAIL + ADMIN_PASSWORD  Login via /auth/login as admin`);
}

function extractCellText(val: ExcelJS.CellValue): string {
  if (!val) return "";
  if (typeof val === "object") {
    if ("text" in val && val.text) return String(val.text).trim();
    if ("richText" in val && Array.isArray(val.richText)) {
      return val.richText.map((part) => part.text).join("").trim();
    }
  }
  return String(val).trim();
}

async function loadExcelManifest(excelPath: string): Promise<Map<number, ExcelSubmissionRow>> {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(excelPath);
  const ws = wb.worksheets[0];
  if (!ws) throw new Error(`No worksheet found in ${excelPath}`);

  const rowsBySeq = new Map<number, ExcelSubmissionRow>();
  for (let r = 2; r <= ws.rowCount; r++) {
    const row = ws.getRow(r);
    const seq = Number(extractCellText(row.getCell(1).value));
    if (!Number.isInteger(seq) || seq <= 0) continue;

    const submissionId = extractCellText(row.getCell(3).value);
    if (!submissionId) {
      throw new Error(`Missing submission ID at Excel row ${r} (seq=${seq})`);
    }

    rowsBySeq.set(seq, {
      seq,
      programCode: extractCellText(row.getCell(2).value),
      submissionId,
      authorName: extractCellText(row.getCell(4).value),
      exportedStatus: extractCellText(row.getCell(9).value),
      expectedPdfName: extractCellText(row.getCell(15).value),
    });
  }
  return rowsBySeq;
}

async function matchBlindFiles(
  dirPath: string,
  rowsBySeq: Map<number, ExcelSubmissionRow>,
): Promise<{
  matched: MatchedBlindFile[];
  unmatched: Array<{ fileName: string; reason: string }>;
  duplicates: Array<{ seq: number; files: string[] }>;
}> {
  const entries = await readdir(dirPath);
  const fileNames = entries
    .filter((name) => !name.startsWith(".") && SUPPORTED_EXTS.has(path.extname(name).toLowerCase()))
    .sort();

  const matched: MatchedBlindFile[] = [];
  const unmatched: Array<{ fileName: string; reason: string }> = [];
  const seenSeqs = new Map<number, string[]>();

  for (const fileName of fileNames) {
    const m = fileName.match(/^(\d+)_/);
    if (!m) {
      unmatched.push({ fileName, reason: "missing leading sequence prefix (<seq>_...)" });
      continue;
    }
    const seq = Number(m[1]);
    const list = seenSeqs.get(seq) ?? [];
    list.push(fileName);
    seenSeqs.set(seq, list);

    const row = rowsBySeq.get(seq);
    if (!row) {
      unmatched.push({ fileName, reason: `sequence ${seq} not found in Excel` });
      continue;
    }

    matched.push({
      ...row,
      fileName,
      filePath: path.join(dirPath, fileName),
      nameDiffersFromExcel: Boolean(row.expectedPdfName) && fileName !== row.expectedPdfName,
    });
  }

  const duplicates = [...seenSeqs.entries()]
    .filter(([, files]) => files.length > 1)
    .map(([seq, files]) => ({ seq, files }));

  return { matched, unmatched, duplicates };
}

function extractErrorMessage<T>(payload: ApiEnvelope<T> | null, fallback: string): string {
  if (!payload) return fallback;
  if (typeof payload.message === "string" && payload.message) return payload.message;
  if (typeof payload.error === "string" && payload.error) return payload.error;
  if (payload.error && typeof payload.error === "object" && payload.error.message) {
    return payload.error.message;
  }
  return fallback;
}

async function resolveAdminToken(apiBase: string): Promise<string> {
  const envToken = process.env.ADMIN_TOKEN?.trim();
  if (envToken) return envToken;

  const email = process.env.ADMIN_EMAIL?.trim();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    printUsage();
    throw new Error("Missing credentials: set ADMIN_TOKEN or both ADMIN_EMAIL and ADMIN_PASSWORD");
  }

  const res = await fetch(`${apiBase}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const json = (await res.json().catch(() => null)) as ApiEnvelope<{
    token?: string;
    user?: { role?: string; email?: string };
  }> | null;

  if (!res.ok || !json?.success || !json.data?.token) {
    throw new Error(`Admin login failed (${res.status}): ${extractErrorMessage(json, res.statusText)}`);
  }
  if (json.data.user?.role !== "admin") {
    throw new Error(`User ${json.data.user?.email ?? email} is not an admin (role=${json.data.user?.role})`);
  }
  return json.data.token;
}

async function fetchWorkflow(apiBase: string, token: string, submissionId: string): Promise<WorkflowResponse> {
  const res = await fetch(`${apiBase}/admin/submissions/${submissionId}/review-workflow`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const json = (await res.json().catch(() => null)) as ApiEnvelope<WorkflowResponse> | null;
  if (!res.ok || !json?.success || !json.data) {
    throw new Error(`GET review-workflow failed (${res.status}): ${extractErrorMessage(json, res.statusText)}`);
  }
  return json.data;
}

function classifyAction(workflow: WorkflowResponse, skipOpenRounds: boolean): PlanAction {
  const { submission, currentRound, rounds } = workflow;
  if (submission.status === "draft" || submission.status === "rejected") {
    return {
      kind: "SKIP",
      reason: `ineligible_status_${submission.status}`,
      detail: `submission status is ${submission.status}`,
    };
  }

  if (!currentRound) {
    const nextRound = rounds.length + 1;
    return {
      kind: "CREATE_AND_UPLOAD",
      nextRound,
      detail: `create round ${nextRound} (full_paper) + upload blind PDF`,
    };
  }

  if (currentRound.blindFileUrl || currentRound.blindFileAvailable) {
    return {
      kind: "SKIP",
      reason: "already_has_blind_file",
      detail: `round ${currentRound.roundNumber} (${currentRound.reviewType}/${currentRound.status}) already has blind file`,
    };
  }

  if (currentRound.reviewType !== "full_paper") {
    return {
      kind: "SKIP",
      reason: "open_abstract_round",
      detail: `round ${currentRound.roundNumber} is open ${currentRound.reviewType} (${currentRound.status})`,
    };
  }

  if (currentRound.status !== "assigning") {
    return {
      kind: "SKIP",
      reason: `open_round_status_${currentRound.status}`,
      detail: `round ${currentRound.roundNumber} is ${currentRound.status}`,
    };
  }

  if (skipOpenRounds) {
    return {
      kind: "SKIP",
      reason: "open_round_skipped_by_flag",
      detail: `round ${currentRound.roundNumber} is already open (assigning) and --skip-open-rounds is set`,
    };
  }

  return {
    kind: "UPLOAD_TO_OPEN_ROUND",
    roundId: currentRound.id,
    roundNumber: currentRound.roundNumber,
    detail: `upload blind PDF into existing round ${currentRound.roundNumber} (full_paper/assigning)`,
  };
}

function mimeTypeForFile(fileName: string): string {
  switch (path.extname(fileName).toLowerCase()) {
    case ".pdf":
      return "application/pdf";
    case ".doc":
      return "application/msword";
    case ".docx":
      return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
    default:
      return "application/octet-stream";
  }
}

async function createFullPaperRound(
  apiBase: string,
  token: string,
  submissionId: string,
): Promise<{ id: string; roundNumber: number }> {
  const res = await fetch(`${apiBase}/admin/submissions/${submissionId}/review-rounds`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ reviewType: "full_paper" }),
  });
  const json = (await res.json().catch(() => null)) as ApiEnvelope<{ id: string; roundNumber: number }> | null;
  if (!res.ok || !json?.success || !json.data?.id) {
    throw new Error(`POST review-rounds failed (${res.status}): ${extractErrorMessage(json, res.statusText)}`);
  }
  return json.data;
}

async function uploadBlindFile(
  apiBase: string,
  token: string,
  roundId: string,
  filePath: string,
  fileName: string,
): Promise<{ blindFileUrl: string }> {
  const bytes = await Bun.file(filePath).arrayBuffer();
  const form = new FormData();
  form.append("file", new File([bytes], fileName, { type: mimeTypeForFile(fileName) }));

  const res = await fetch(`${apiBase}/admin/review-rounds/${roundId}/blind-file`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: form,
  });
  const json = (await res.json().catch(() => null)) as ApiEnvelope<{ blindFileUrl: string }> | null;
  if (!res.ok || !json?.success || !json.data) {
    throw new Error(`POST blind-file failed (${res.status}): ${extractErrorMessage(json, res.statusText)}`);
  }
  return json.data;
}

function formatSeq(seq: number): string {
  return String(seq).padStart(3, "0");
}

function printMapOnlyReport(items: MatchedBlindFile[]): void {
  for (const item of items) {
    const diffNote = item.nameDiffersFromExcel ? ` (excel: ${item.expectedPdfName})` : "";
    console.log(
      `[${formatSeq(item.seq)}] ${item.programCode || "-"} | ${item.submissionId} | ${item.fileName}${diffNote}`,
    );
  }
}

async function main(): Promise<void> {
  const options = parseCliArgs(process.argv.slice(2));
  const rowsBySeq = await loadExcelManifest(options.excelPath);
  const { matched, unmatched, duplicates } = await matchBlindFiles(options.dirPath, rowsBySeq);

  console.log(`Manifest rows: ${rowsBySeq.size} | Blind files matched: ${matched.length}`);
  if (unmatched.length) {
    console.error(`Unmatched files (${unmatched.length}):`);
    for (const u of unmatched) console.error(`  - ${u.fileName}: ${u.reason}`);
  }
  if (duplicates.length) {
    console.error(`Duplicate sequence numbers (${duplicates.length}):`);
    for (const d of duplicates) console.error(`  - seq ${formatSeq(d.seq)}: ${d.files.join(", ")}`);
  }

  const targets = options.onlySeqs
    ? matched.filter((item) => options.onlySeqs!.has(item.seq))
    : matched;

  if (options.onlySeqs) {
    console.log(`Filtered with --only: ${targets.length} item(s)`);
  }

  if (options.mapOnly) {
    printMapOnlyReport(targets);
    if (unmatched.length || duplicates.length) process.exit(1);
    return;
  }

  const token = await resolveAdminToken(options.apiBase);
  const modeLabel = options.apply ? "APPLY" : "DRY-RUN";
  console.log(`Mode: ${modeLabel} | API: ${options.apiBase}\n`);

  const counts = {
    CREATE_AND_UPLOAD: 0,
    UPLOAD_TO_OPEN_ROUND: 0,
    SKIP: 0,
    ERROR: 0,
  };
  const skipReasons = new Map<string, number>();

  for (const item of targets) {
    const tag = `[${formatSeq(item.seq)}] ${item.programCode || "-"}`;
    try {
      const workflow = await fetchWorkflow(options.apiBase, token, item.submissionId);
      const plan = classifyAction(workflow, options.skipOpenRounds);

      if (plan.kind === "SKIP") {
        counts.SKIP++;
        skipReasons.set(plan.reason, (skipReasons.get(plan.reason) ?? 0) + 1);
        console.log(`${tag} | SKIP (${plan.reason}) | ${plan.detail}`);
        continue;
      }

      if (!options.apply) {
        counts[plan.kind]++;
        console.log(`${tag} | ${plan.kind} (dry-run) | ${plan.detail}`);
        continue;
      }

      if (plan.kind === "CREATE_AND_UPLOAD") {
        const created = await createFullPaperRound(options.apiBase, token, item.submissionId);
        const uploaded = await uploadBlindFile(options.apiBase, token, created.id, item.filePath, item.fileName);
        counts.CREATE_AND_UPLOAD++;
        console.log(`${tag} | CREATED_AND_UPLOADED | round=${created.roundNumber} | ${uploaded.blindFileUrl}`);
      } else {
        const uploaded = await uploadBlindFile(options.apiBase, token, plan.roundId, item.filePath, item.fileName);
        counts.UPLOAD_TO_OPEN_ROUND++;
        console.log(`${tag} | UPLOADED_TO_OPEN_ROUND | round=${plan.roundNumber} | ${uploaded.blindFileUrl}`);
      }
    } catch (err) {
      counts.ERROR++;
      const message = err instanceof Error ? err.message : String(err);
      console.error(`${tag} | ERROR | ${message}`);
    }
  }

  console.log("\n--- Summary ---");
  console.log(`Mode: ${modeLabel}`);
  console.log(`Total processed: ${targets.length}`);
  console.log(`CREATE_AND_UPLOAD: ${counts.CREATE_AND_UPLOAD}`);
  console.log(`UPLOAD_TO_OPEN_ROUND: ${counts.UPLOAD_TO_OPEN_ROUND}`);
  console.log(`SKIP: ${counts.SKIP}`);
  for (const [reason, count] of skipReasons.entries()) {
    console.log(`  - ${reason}: ${count}`);
  }
  console.log(`ERROR: ${counts.ERROR}`);
  console.log(
    options.apply
      ? "Applied changes to server. No reviewers were assigned and no emails were sent."
      : "Dry-run only. Re-run with --apply to execute changes.",
  );

  if (counts.ERROR > 0 || unmatched.length > 0 || duplicates.length > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
