<template>
  <div class="overflow-hidden bg-gradient-to-b from-sky-100 via-meadow-50 to-white">
    <!-- ═══════════ HERO — Low-Carbon Technology Photo ═══════════ -->
    <section class="relative min-h-[95vh] flex items-start sm:items-center justify-center overflow-hidden bg-meadow-950">
      <!-- Background photo: low-carbon environmental technology campus -->
      <div class="absolute inset-0">
        <img
          :src="heroImage"
          alt="Low-carbon environmental technology campus with solar panels and smart monitoring systems"
          class="w-full h-full object-cover hero-photo"
        />
      </div>

      <!-- Layered overlays -->
      <div class="absolute inset-0 bg-gradient-to-b from-meadow-950/45 via-meadow-900/30 to-meadow-950/75" />
      <div class="absolute inset-0 bg-gradient-to-tr from-meadow-900/45 via-transparent to-sky-900/25" />
      <div class="absolute inset-0 hero-vignette" />

      <!-- Floating particles -->
      <div class="bubbles-container">
        <div v-for="i in 30" :key="'b' + i" class="bubble bubble--hero" :style="bubbleStyle(i)" />
      </div>

      <!-- Content -->
      <div class="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 text-center pt-8 sm:pt-0 sm:mt-[-5vh]">
        <NuxtLink
          to="/awards"
          class="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-amber-300/50 rounded-full px-5 sm:px-6 py-2.5 mb-5 sm:mb-6 hero-fade hero-fade--1 shadow-lg shadow-meadow-950/30 hover:bg-white/20 transition-colors">
          <span class="w-2.5 h-2.5 rounded-full bg-amber-300 animate-pulse shadow-sm shadow-amber-200" />
          <span class="text-sm font-semibold tracking-wide text-white">TSHE-CON 2026</span>
          <span class="hidden sm:inline-block w-1 h-1 rounded-full bg-white/40" />
          <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-400 text-meadow-950 shadow-sm">
            ประกาศผลรางวัลการนำเสนอผลงานวิชาการ
          </span>
        </NuxtLink>

        <h1
          class="font-display flex flex-col items-center gap-2 sm:gap-3 md:gap-4 text-[1.65rem] sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-5 hero-fade hero-fade--2 text-white drop-shadow-2xl">
          <span class="block leading-[1.35]">การประชุมวิชาการระดับชาติ</span>
          <span class="block leading-[1.35]">สมาคมสถาบันอุดมศึกษาสิ่งแวดล้อมไทย</span>
          <span class="block leading-[1.35]">ครั้งที่ 5</span>
        </h1>

        <p class="text-sm sm:text-xl md:text-2xl text-sky-100 font-bold max-w-5xl mx-auto mb-4 sm:mb-5 hero-fade hero-fade--3 drop-shadow-lg leading-snug">
          The 5th National Academic Conference of Thai Society of Higher Education Institutes on Environment
        </p>

        <p class="text-xs sm:text-base md:text-lg text-white/80 max-w-3xl mx-auto mb-6 sm:mb-8 hero-fade hero-fade--4 drop-shadow-md leading-relaxed">
          <span class="font-semibold text-meadow-200">Theme:</span>
          Innovative Environmental Technologies for a Sustainable and Low-Carbon Future<br class="hidden sm:block" />
          เทคโนโลยีสิ่งแวดล้อมเชิงนวัตกรรมเพื่ออนาคตที่ยั่งยืนและสังคมคาร์บอนต่ำ
        </p>

        <!-- Post-Conference Completion Banner -->
        <div class="max-w-2xl mx-auto mb-8 sm:mb-10 hero-fade hero-fade--5 rounded-2xl border border-amber-300/45 bg-meadow-950/60 backdrop-blur-md px-5 py-4 shadow-xl shadow-meadow-950/40">
          <div class="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-300 mb-1">
            <UIcon name="i-heroicons-sparkles-solid" class="w-4 h-4" />
            <span>12–13 พฤศจิกายน 2569 · งานประชุมวิชาการเสร็จสิ้นเรียบร้อยแล้ว</span>
          </div>
          <p class="text-xs sm:text-sm text-white/90 leading-relaxed">
            ขอขอบคุณผู้เข้าร่วมงานและผู้นำเสนอผลงานทุกท่าน และขอแสดงความยินดีกับผู้ได้รับรางวัลการนำเสนอผลงานวิชาการทั้ง 3 ประเภท
          </p>
        </div>

        <div class="flex flex-col sm:flex-row flex-wrap gap-3.5 sm:gap-4 justify-center hero-fade hero-fade--6">
          <NuxtLink to="/awards"
            class="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-400 font-bold text-meadow-950 text-base sm:text-lg shadow-2xl shadow-amber-500/40 hover:from-amber-300 hover:to-yellow-300 hover:scale-[1.04] hover:-translate-y-0.5 transition-all duration-300">
            <UIcon name="i-heroicons-trophy-solid" class="w-5 h-5" />
            ประกาศผลรางวัลการนำเสนอ
          </NuxtLink>
          <a
            :href="PARTICIPANT_CERTIFICATES_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 font-bold text-white text-base sm:text-lg shadow-2xl shadow-emerald-950/40 hover:from-emerald-400 hover:to-teal-400 hover:scale-[1.04] hover:-translate-y-0.5 transition-all duration-300"
          >
            <UIcon name="i-heroicons-academic-cap" class="w-5 h-5" />
            ใบประกาศนียบัตรผู้เข้าร่วมงาน
            <UIcon name="i-heroicons-arrow-top-right-on-square" class="w-4 h-4 opacity-85" />
          </a>
          <a
            :href="bookOfAbstractsPdfUrl"
            download="TSHE-CON-2026-Book-of-Abstracts.pdf"
            class="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl border-2 border-meadow-300/75 bg-meadow-500/25 backdrop-blur-md text-white font-bold text-base sm:text-lg hover:bg-meadow-500/35 hover:border-meadow-200 hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-meadow-950/20">
            <UIcon name="i-heroicons-book-open" class="w-5 h-5 text-meadow-200" />
            เล่มรวมบทคัดย่อ (PDF)
          </a>
          <NuxtLink to="/program"
            class="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl border-2 border-sky-300/60 bg-sky-400/15 backdrop-blur-md text-white font-semibold text-base sm:text-lg hover:bg-sky-400/25 hover:border-sky-300 hover:scale-[1.02] transition-all duration-300">
            <UIcon name="i-heroicons-calendar-days" class="w-5 h-5" />
            โปรแกรมการประชุม
          </NuxtLink>
        </div>
      </div>

      <!-- Scroll hint -->
      <div
        class="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/50 hero-fade hero-fade--7">
        <span class="text-xs tracking-[0.2em] uppercase font-medium">Scroll</span>
        <div class="w-px h-8 bg-gradient-to-b from-white/60 to-transparent scroll-line" />
      </div>
    </section>

    <!-- ═══════════ PARTICIPANT CERTIFICATES — Google Drive Banner ═══════════ -->
    <section id="certificates-section" class="relative py-8 sm:py-10 bg-gradient-to-b from-meadow-50/70 to-amber-50/60 border-b border-meadow-100">
      <div class="max-w-6xl mx-auto px-6">
        <div class="rounded-3xl border border-emerald-200 bg-white shadow-lg shadow-meadow-950/5 p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div class="flex items-start gap-4">
            <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200">
              <UIcon name="i-heroicons-academic-cap" class="h-6 w-6" />
            </div>
            <div>
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-900 text-xs font-bold uppercase tracking-[0.18em] mb-2">
                <UIcon name="i-heroicons-academic-cap" class="w-3.5 h-3.5 text-emerald-700" />
                Participant Certificates · TSHE-CON 2026
              </div>
              <h2 class="font-display text-2xl sm:text-3xl font-bold text-meadow-950">
                ใบประกาศนียบัตรผู้เข้าร่วมงานประชุมวิชาการ
              </h2>
              <p class="text-stone-600 mt-1.5 text-sm sm:text-base leading-relaxed">
                ผู้เข้าร่วมงานประชุมวิชาการระดับชาติ สมาคมสถาบันอุดมศึกษาสิ่งแวดล้อมไทย ครั้งที่ 5 สามารถค้นหาและดาวน์โหลดใบประกาศนียบัตรได้ผ่าน Google Drive
              </p>
            </div>
          </div>

          <a
            :href="PARTICIPANT_CERTIFICATES_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-sm sm:text-base shadow-md shadow-emerald-900/15 hover:from-emerald-500 hover:to-teal-500 transition-all shrink-0"
          >
            <UIcon name="i-heroicons-academic-cap" class="w-5 h-5" />
            ดาวน์โหลดใบประกาศนียบัตร (Google Drive)
            <UIcon name="i-heroicons-arrow-top-right-on-square" class="w-4 h-4 opacity-90" />
          </a>
        </div>
      </div>
    </section>

    <!-- ═══════════ AWARD RESULTS — Official Winners Showcase ═══════════ -->
    <section id="awards-section" class="relative py-20 bg-gradient-to-b from-amber-50/60 via-white to-meadow-50/40 border-b border-meadow-100">
      <div class="max-w-6xl mx-auto px-6">
        <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold uppercase tracking-[0.2em] mb-3">
              <UIcon name="i-heroicons-trophy-solid" class="w-4 h-4 text-amber-600" />
              Award Results · TSHE-CON 2026
            </div>
            <h2 class="font-display text-3xl sm:text-4xl font-bold text-meadow-950">
              ประกาศผลรางวัลการนำเสนอผลงานวิชาการ
            </h2>
            <p class="text-stone-600 mt-2 text-sm sm:text-base">
              การประชุมวิชาการระดับชาติ สมาคมสถาบันอุดมศึกษาสิ่งแวดล้อมไทย ครั้งที่ 5 (12–13 พฤศจิกายน 2569)
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <NuxtLink
              to="/awards"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-meadow-700 text-white font-bold text-sm hover:bg-meadow-800 transition-colors shadow-md shadow-meadow-900/10"
            >
              <UIcon name="i-heroicons-trophy" class="w-4 h-4 text-amber-300" />
              ดูหน้าประกาศผลฉบับเต็ม
            </NuxtLink>
            <a
              :href="awardResultsPdfUrl"
              download="TSHE-CON-2026-Award-Results.pdf"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-amber-300 bg-amber-50 text-amber-950 font-bold text-sm hover:bg-amber-100 transition-colors shadow-sm"
            >
              <UIcon name="i-heroicons-arrow-down-tray" class="w-4 h-4 text-amber-700" />
              ดาวน์โหลดประกาศผล (PDF)
            </a>
          </div>
        </div>

        <div class="space-y-8">
          <div
            v-for="category in awardCategories"
            :key="category.key"
            class="rounded-3xl border border-stone-200 bg-white shadow-lg shadow-meadow-950/5 overflow-hidden"
          >
            <div
              class="bg-gradient-to-r px-6 py-4 text-white flex flex-wrap items-center justify-between gap-3"
              :class="category.headerClass"
            >
              <div class="flex items-center gap-2.5">
                <UIcon name="i-heroicons-trophy-solid" class="w-5 h-5 text-amber-300 shrink-0" />
                <h3 class="text-lg sm:text-xl font-bold">{{ category.title }}</h3>
              </div>
              <span class="rounded-full bg-white/15 px-3 py-0.5 text-xs font-bold text-white">
                {{ category.awards.length }} รางวัล
              </span>
            </div>

            <div class="divide-y divide-stone-100">
              <div
                v-for="award in category.awards"
                :key="award.code"
                class="p-5 sm:p-6 hover:bg-stone-50/70 transition-colors"
              >
                <div class="flex flex-wrap items-center gap-2 mb-2">
                  <span
                    class="inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-xs font-bold"
                    :class="
                      award.tier === 'first'
                        ? 'bg-amber-400 text-meadow-950'
                        : award.tier === 'second'
                          ? 'bg-sky-600 text-white'
                          : award.tier === 'third'
                            ? 'bg-orange-600 text-white'
                            : 'bg-meadow-700 text-white'
                    "
                  >
                    {{ award.rankLabel }}
                  </span>
                  <span class="inline-flex items-center rounded-md bg-stone-900 px-2.5 py-0.5 text-xs font-bold text-white">
                    {{ award.code }}
                  </span>
                </div>

                <h4 class="text-sm sm:text-base font-bold text-stone-900 leading-relaxed">
                  {{ award.title }}
                </h4>
                <p class="mt-1.5 text-xs sm:text-sm text-stone-700 leading-relaxed">
                  <span class="font-bold text-meadow-900">ผู้แต่ง:</span> {{ award.authors }}
                </p>
                <p class="mt-0.5 text-xs sm:text-sm text-sky-900 font-medium leading-relaxed">
                  <span class="font-bold">สังกัด:</span> {{ award.affiliation }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════ STATS — Soft Meadow Cards ═══════════ -->
    <section class="relative py-20 bg-white">
      <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-meadow-300 to-transparent" />

      <div class="max-w-6xl mx-auto px-6">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div v-for="(stat, i) in stats" :key="i"
            class="group relative rounded-3xl p-8 text-center border-2 transition-all duration-500 hover:scale-[1.03] hover:-translate-y-1"
            :class="stat.cardClass">
            <div class="font-display text-5xl font-bold mb-2" :class="stat.valueClass">{{ stat.value }}</div>
            <div class="text-sm font-semibold tracking-wide" :class="stat.labelClass">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════ CTA BANNER — Solar Field Photo ═══════════ -->
    <section class="py-4 bg-meadow-50">
      <div class="max-w-5xl mx-auto px-6">
        <div class="relative overflow-hidden rounded-3xl shadow-2xl shadow-meadow-200/40">
          <!-- Background photo -->
          <div class="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1800&q=80&auto=format&fit=crop"
              alt="Solar panels at sunset"
              class="w-full h-full object-cover"
            />
          </div>
          <div class="absolute inset-0 bg-gradient-to-r from-meadow-900/85 via-meadow-800/70 to-meadow-900/80" />
          <!-- Bubble decorations -->
          <div v-for="i in 8" :key="'cb' + i" class="absolute rounded-full border border-white/20 bg-white/[0.07]"
            :style="ctaBubbleStyle(i)" />

          <div class="relative px-8 py-12 sm:py-16 text-center text-white">
            <div class="inline-flex items-center gap-2 bg-stone-900/70 backdrop-blur-md rounded-full px-4 py-1.5 mb-5 border border-white/25 shadow-lg">
              <UIcon name="i-heroicons-lock-closed" class="w-3.5 h-3.5 text-amber-200" />
              <span class="text-xs font-bold tracking-wide text-white">ปิดรับบทความฉบับเต็มแล้ว</span>
            </div>
            <h2 class="font-display text-3xl sm:text-4xl font-bold mb-3">
              ปิดรับบทความฉบับเต็มเพื่อลง Proceeding แล้ว <span class="text-amber-200 drop-shadow-md">(ครบกำหนด 20 พ.ย. 2569)</span>
            </h2>
            <p class="text-white/90 mb-7 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              ระบบปิดรับการส่งบทความฉบับสมบูรณ์ (Full Paper) เรียบร้อยแล้ว ขอบคุณผู้นำเสนอทุกท่าน สำหรับผู้ที่ได้รับแจ้งให้แก้ไขจากคณะกรรมการ สามารถเข้าสู่ระบบเพื่อติดตามผลและส่งฉบับแก้ไขได้
            </p>
            <div class="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <button @click="goToAuthorDashboard"
                class="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-white text-meadow-800 font-bold hover:bg-meadow-50 hover:scale-[1.03] shadow-xl transition-all duration-300">
                เข้าสู่ระบบติดตามสถานะ →
              </button>
              <NuxtLink to="/program"
                class="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-400 text-meadow-950 font-bold hover:bg-amber-300 hover:scale-[1.03] shadow-xl transition-all duration-300">
                <UIcon name="i-heroicons-calendar-days" class="w-5 h-5" />
                ตารางการนำเสนอผลงาน
              </NuxtLink>
              <a
                :href="bookOfAbstractsPdfUrl"
                download="TSHE-CON-2026-Book-of-Abstracts.pdf"
                class="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-500/90 text-white font-bold hover:bg-sky-400 hover:scale-[1.03] shadow-xl transition-all duration-300">
                <UIcon name="i-heroicons-book-open" class="w-5 h-5" />
                เล่มรวมบทคัดย่อ (PDF)
              </a>
              <NuxtLink to="/presenter-guidelines"
                class="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/15 backdrop-blur-md border border-white/30 text-white font-semibold hover:bg-white/25 hover:scale-[1.03] transition-all duration-300">
                <UIcon name="i-heroicons-document-text" class="w-5 h-5 text-meadow-200" />
                คำแนะนำสำหรับผู้นำเสนอ
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════ OFFICIAL POSTER & EXTENSION HIGHLIGHTS ═══════════ -->
    <section id="poster-section" class="py-20 bg-gradient-to-b from-white via-meadow-50/50 to-white relative overflow-hidden">
      <div class="max-w-6xl mx-auto px-6 relative z-10">
        <div class="text-center mb-12 sm:mb-16">
          <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-meadow-100 text-meadow-800 text-xs font-semibold uppercase tracking-[0.25em] mb-3">
            <span class="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            Official Conference Poster
          </div>
          <h2 class="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-meadow-950">
            โปสเตอร์ประชาสัมพันธ์โครงการ
          </h2>
          <p class="text-gray-600 mt-3 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            การประชุมวิชาการระดับชาติ สมาคมสถาบันอุดมศึกษาสิ่งแวดล้อมไทย ครั้งที่ 5
            <br class="hidden sm:block" />
            <span class="text-rose-600 font-semibold">ขยายเวลาเปิดรับบทคัดย่อ (Abstract) ถึงวันที่ 30 ตุลาคม 2569</span>
          </p>
          <div class="w-16 h-1.5 bg-gradient-to-r from-meadow-400 via-sky-400 to-amber-400 rounded-full mx-auto mt-4" />
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <!-- Poster Showcase (5 cols) -->
          <div class="lg:col-span-5 flex flex-col items-center">
            <div
              class="group relative w-full max-w-md rounded-3xl overflow-hidden bg-white p-2.5 sm:p-3 border-2 border-meadow-200 shadow-2xl shadow-meadow-900/15 transition-all duration-500 hover:border-meadow-400 hover:shadow-meadow-900/25 hover:-translate-y-1 cursor-pointer"
              @click="showPosterModal = true"
            >
              <div class="relative rounded-2xl overflow-hidden bg-stone-100 aspect-[1/1.414]">
                <img
                  :src="posterImage"
                  alt="โปสเตอร์การประชุมวิชาการระดับชาติ สมาคมสถาบันอุดมศึกษาสิ่งแวดล้อมไทย ครั้งที่ 5 (TSHE-CON 2026)"
                  class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                />

                <!-- Hover overlay -->
                <div class="absolute inset-0 bg-meadow-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                  <div class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/95 text-meadow-950 font-bold text-sm shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <UIcon name="i-heroicons-magnifying-glass-plus" class="w-5 h-5 text-meadow-600" />
                    คลิกดูภาพขยายเต็มจอ
                  </div>
                </div>

                <!-- Top Badge -->
                <div class="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-600/90 text-white text-xs font-bold shadow-md backdrop-blur-sm">
                  <UIcon name="i-heroicons-clock" class="w-3.5 h-3.5" />
                  ขยายเวลาถึง 30 ต.ค. 69
                </div>
              </div>
            </div>

            <div class="mt-4 flex flex-wrap items-center justify-center gap-3 w-full max-w-md">
              <button
                type="button"
                @click="showPosterModal = true"
                class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-meadow-200 text-meadow-800 text-xs sm:text-sm font-semibold hover:bg-meadow-50 transition-colors shadow-sm"
              >
                <UIcon name="i-heroicons-arrows-pointing-out" class="w-4 h-4 text-meadow-600" />
                ดูโปสเตอร์ขนาดเต็ม
              </button>
              <a
                :href="posterImage"
                download="TSHE-CON-2026-Poster.png"
                class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-meadow-600 text-white text-xs sm:text-sm font-semibold hover:bg-meadow-700 transition-colors shadow-sm"
              >
                <UIcon name="i-heroicons-arrow-down-tray" class="w-4 h-4" />
                ดาวน์โหลดโปสเตอร์ (HD)
              </a>
            </div>
          </div>

          <!-- Poster Info & Key Highlights (7 cols) -->
          <div class="lg:col-span-7 space-y-5">
            <!-- Proceeding Status Card -->
            <div class="rounded-2xl bg-gradient-to-br from-stone-50 via-amber-50/40 to-white border-2 border-stone-200 p-5 sm:p-6 shadow-sm">
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-stone-600 to-stone-700 text-white flex items-center justify-center flex-shrink-0 shadow-md">
                  <UIcon name="i-heroicons-lock-closed" class="w-6 h-6" />
                </div>
                <div class="flex-1 min-w-0">
                  <div class="inline-flex items-center gap-2 mb-1">
                    <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-stone-700 text-white">
                      ปิดรับแล้ว
                    </span>
                    <span class="text-xs font-semibold text-stone-600">บทความเพื่อลง Proceeding</span>
                  </div>
                  <h3 class="text-lg sm:text-xl font-bold text-stone-900 leading-snug">
                    ปิดรับบทความฉบับเต็มเพื่อลง Proceeding แล้ว (20 พฤศจิกายน 2569)
                  </h3>
                  <p class="text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
                    ระบบปิดรับบทความฉบับสมบูรณ์ (Full Paper) เรียบร้อยแล้ว ปัจจุบันอยู่ระหว่างกระบวนการพิจารณาและจัดทำรายงานสืบเนื่องจากการประชุมวิชาการ
                  </p>
                </div>
              </div>
            </div>

            <!-- Schedule Highlights Box -->
            <div class="rounded-2xl bg-white border border-meadow-100 p-5 sm:p-6 shadow-md shadow-meadow-900/5 space-y-3">
              <h4 class="text-sm font-bold uppercase tracking-wider text-meadow-900 flex items-center gap-2">
                <UIcon name="i-heroicons-calendar-days" class="w-4 h-4 text-meadow-600" />
                กำหนดการสำคัญตามโปสเตอร์ประชาสัมพันธ์
              </h4>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm pt-1">
                <div class="p-3 rounded-xl bg-stone-50 border border-stone-200">
                  <div class="text-[11px] font-bold uppercase tracking-wider text-stone-600">ปิดรับ Proceeding (ปิดรับแล้ว)</div>
                  <div class="font-bold text-stone-900 mt-0.5">20 พ.ย. 69</div>
                </div>
                <div class="p-3 rounded-xl bg-stone-50 border border-stone-200">
                  <div class="text-[11px] font-semibold uppercase tracking-wider text-stone-500">ประกาศผลพิจารณาบทคัดย่อ</div>
                  <div class="font-bold text-stone-900 mt-0.5">4 พ.ย. 69</div>
                </div>
                <div class="p-3 rounded-xl bg-stone-50 border border-stone-200">
                  <div class="text-[11px] font-semibold uppercase tracking-wider text-stone-500">เปิดรับบทความฉบับสมบูรณ์</div>
                  <div class="font-bold text-stone-900 mt-0.5">4 พ.ย. 69</div>
                </div>
                <div class="p-3 rounded-xl bg-stone-50 border border-stone-200">
                  <div class="text-[11px] font-semibold uppercase tracking-wider text-stone-500">ประกาศโปรแกรมนำเสนอ</div>
                  <div class="font-bold text-stone-900 mt-0.5">6 พ.ย. 69</div>
                </div>
              </div>

              <div class="p-3.5 rounded-xl bg-meadow-50 border border-meadow-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div class="flex items-center gap-2.5">
                  <UIcon name="i-heroicons-academic-cap" class="w-5 h-5 text-meadow-700 shrink-0" />
                  <div>
                    <span class="text-xs font-bold text-meadow-900">วันจัดงานประชุมวิชาการ (12 — 13 พ.ย. 69)</span>
                    <span class="text-xs text-meadow-700 block">ณ อาคาร 99 อุทยานเทคโนโลยี มจพ.</span>
                  </div>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                  <NuxtLink
                    to="/program"
                    class="inline-flex items-center gap-1.5 rounded-lg bg-meadow-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-meadow-800 transition-colors shadow-sm"
                  >
                    <UIcon name="i-heroicons-calendar-days" class="w-3.5 h-3.5" />
                    ดูโปรแกรมการประชุม
                  </NuxtLink>
                  <a
                    :href="bookOfAbstractsPdfUrl"
                    download="TSHE-CON-2026-Book-of-Abstracts.pdf"
                    class="inline-flex items-center gap-1.5 rounded-lg bg-sky-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-sky-800 transition-colors shadow-sm"
                  >
                    <UIcon name="i-heroicons-book-open" class="w-3.5 h-3.5" />
                    เล่มรวมบทคัดย่อ (158 หน้า)
                  </a>
                  <a
                    :href="programPdfUrl"
                    download="TSHE-CON-2026-Program.pdf"
                    class="inline-flex items-center gap-1.5 rounded-lg border border-meadow-300 bg-white px-3 py-1.5 text-xs font-bold text-meadow-800 hover:bg-meadow-100 transition-colors shadow-sm"
                  >
                    <UIcon name="i-heroicons-arrow-down-tray" class="w-3.5 h-3.5 text-meadow-600" />
                    กำหนดการ (18 หน้า)
                  </a>
                </div>
              </div>
            </div>

            <!-- Registration Rates Box -->
            <div class="rounded-2xl bg-white border border-meadow-100 p-5 sm:p-6 shadow-md shadow-meadow-900/5">
              <h4 class="text-sm font-bold uppercase tracking-wider text-meadow-900 flex items-center justify-between mb-3">
                <span class="flex items-center gap-2">
                  <UIcon name="i-heroicons-banknotes" class="w-4 h-4 text-meadow-600" />
                  อัตราค่าลงทะเบียนผู้นำเสนอผลงานและผู้เข้าร่วมงาน
                </span>
                <span class="text-xs font-normal text-gray-500">Early Bird ภายใน 14 ต.ค. 69</span>
              </h4>

              <div class="grid grid-cols-2 gap-3 text-sm">
                <div class="rounded-xl border border-sky-200 bg-sky-50/60 p-3">
                  <div class="text-xs text-sky-800 font-semibold">นิสิต / นักศึกษา</div>
                  <div class="mt-1 flex items-baseline gap-1.5">
                    <span class="text-xl font-bold text-sky-950">500</span>
                    <span class="text-xs text-sky-700">บาท (Early Bird)</span>
                  </div>
                  <div class="text-[11px] text-gray-500 mt-0.5">ปกติ 700 บาท</div>
                </div>

                <div class="rounded-xl border border-meadow-200 bg-meadow-50/60 p-3">
                  <div class="text-xs text-meadow-800 font-semibold">อาจารย์ / นักวิจัย / บุคคลทั่วไป</div>
                  <div class="mt-1 flex items-baseline gap-1.5">
                    <span class="text-xl font-bold text-meadow-950">2,000</span>
                    <span class="text-xs text-meadow-700">บาท (Early Bird)</span>
                  </div>
                  <div class="text-[11px] text-gray-500 mt-0.5">ปกติ 2,500 บาท</div>
                </div>
              </div>
            </div>

            <!-- CTAs -->
            <div class="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                @click="goToAuthorDashboard"
                class="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-meadow-600 to-meadow-700 text-white font-bold text-base shadow-lg shadow-meadow-600/30 hover:shadow-xl hover:from-meadow-500 hover:to-meadow-600 hover:scale-[1.01] transition-all duration-300"
              >
                ส่งบทคัดย่อ
                <UIcon name="i-heroicons-arrow-right" class="w-4 h-4" />
              </button>
              <button
                @click="showRegModal = true"
                class="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-meadow-300 bg-white text-meadow-800 font-semibold text-base hover:bg-meadow-50 hover:border-meadow-400 transition-all duration-300 shadow-sm"
              >
                ลงทะเบียนเข้าร่วมงาน
                <UIcon name="i-heroicons-ticket" class="w-4 h-4 text-meadow-600" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════ TRACKS — Garden of Topics ═══════════ -->
    <section class="py-24 bg-gradient-to-b from-white via-meadow-50/40 to-white relative">
      <!-- Floating bubbles in tracks section -->
      <div v-for="i in 6" :key="'tb' + i" class="absolute rounded-full bg-meadow-200/30 bubble-slow"
        :style="sectionBubbleStyle(i)" />

      <div class="max-w-6xl mx-auto px-6 relative z-10">
        <div class="text-center mb-14">
          <span class="text-xs font-bold tracking-[0.2em] uppercase text-meadow-600 mb-3 block">Research Tracks</span>
          <h2 class="font-display text-3xl sm:text-4xl font-bold text-meadow-900">หัวข้อการนำเสนอผลงาน</h2>
          <div class="w-16 h-1.5 bg-gradient-to-r from-meadow-400 to-sky-400 rounded-full mx-auto mt-5" />
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <div v-for="(track, i) in tracks" :key="track.th"
            class="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:shadow-meadow-900/30 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 min-h-[280px] flex flex-col">
            <div class="absolute inset-0 overflow-hidden">
              <img :src="track.bg" :alt="track.en"
                class="w-full h-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-110"
                loading="lazy" />
            </div>
            <div class="absolute inset-0 bg-gradient-to-t from-meadow-950/95 via-meadow-900/70 to-meadow-900/25" />
            <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-meadow-400 via-sky-400 to-cyan-400" />

            <div class="relative p-6 flex flex-col h-full text-white">
              <div class="flex items-center justify-between mb-6">
                <div
                  class="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 shadow-lg">
                  <UIcon :name="track.icon" class="w-5 h-5" />
                </div>
                <div class="text-[10px] font-bold text-white/80 tracking-[0.2em] uppercase">Track {{ String(i + 1).padStart(2, '0') }}</div>
              </div>

              <div class="mt-auto">
                <div class="text-[10px] font-bold text-meadow-300 tracking-[0.2em] uppercase mb-2">{{ track.tag }}</div>
                <h3 class="font-semibold text-lg mb-1.5 leading-[1.45] drop-shadow-lg">
                  <span v-for="line in track.thLines ?? [track.th]" :key="line" class="block">{{ line }}</span>
                </h3>
                <p class="text-sm text-white/85 font-medium leading-snug">{{ track.en }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════ TIMELINE — Meadow Path ═══════════ -->
    <section class="py-24 bg-gradient-to-br from-meadow-950 via-teal-900 to-sky-950 relative overflow-hidden">
      <!-- Texture dots -->
      <div
        class="absolute inset-0 opacity-[0.06] pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMSIgZmlsbD0id2hpdGUiLz48L3N2Zz4=')]" />
      <!-- Glow -->
      <div class="absolute inset-0 bg-black/20" />
      <div class="absolute top-0 right-1/4 w-96 h-96 bg-meadow-400/15 rounded-full blur-[120px]" />
      <div class="absolute bottom-0 left-1/4 w-72 h-72 bg-sky-300/15 rounded-full blur-[100px]" />
      <!-- Bubbles -->
      <div v-for="i in 10" :key="'tlb' + i"
        class="absolute rounded-full border border-white/10 bg-white/[0.03] bubble-timeline"
        :style="timelineBubbleStyle(i)" />

      <div class="relative max-w-3xl mx-auto px-6">
        <div class="text-center mb-14">
          <span class="text-xs font-bold tracking-[0.2em] uppercase text-meadow-100 mb-3 block drop-shadow-md">Important
            Dates</span>
          <h2 class="font-display text-3xl sm:text-4xl font-bold text-white drop-shadow-lg">กำหนดการที่สำคัญ</h2>
          <div class="w-16 h-1.5 bg-gradient-to-r from-meadow-300 to-amber-300 rounded-full mx-auto mt-5" />
        </div>

        <div class="relative">
          <!-- Vertical path -->
          <div
            class="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-meadow-300/60 via-meadow-400/20 to-transparent" />

          <div class="space-y-3">
            <div v-for="(item, i) in timeline" :key="i" class="relative flex items-start gap-6">
              <div
                class="relative z-10 flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 shadow-lg"
                :class="item.highlight
                  ? 'bg-amber-300 border-amber-100 text-meadow-950 shadow-amber-900/20'
                  : 'bg-white border-meadow-100 text-meadow-800 shadow-meadow-950/15'">
                <UIcon :name="item.icon" class="w-5 h-5" />
              </div>
              <div
                class="flex-1 mb-3 rounded-2xl border px-5 py-4 shadow-xl backdrop-blur-md"
                :class="item.highlight
                  ? 'border-amber-200/70 bg-amber-50/95 shadow-amber-950/20'
                  : 'border-white/70 bg-white/[0.92] shadow-meadow-950/15'">
                <div class="flex items-center gap-2 flex-wrap mb-1">
                  <span class="font-bold text-meadow-950">{{ item.title }}</span>
                  <span
                    v-if="item.badge"
                    class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold shadow-sm"
                    :class="item.highlight ? 'bg-rose-600 text-white' : 'bg-stone-600 text-white'"
                  >
                    <UIcon :name="item.highlight ? 'i-heroicons-clock' : 'i-heroicons-lock-closed'" class="w-3.5 h-3.5" />
                    {{ item.badge }}
                  </span>
                </div>
                <div class="text-sm font-semibold" :class="item.highlight ? 'text-amber-800' : 'text-sky-900'">{{ item.date }}</div>
                <div v-if="item.programLink" class="mt-2.5 flex flex-wrap items-center gap-2">
                  <NuxtLink
                    to="/program"
                    class="inline-flex items-center gap-1.5 rounded-lg bg-meadow-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-meadow-800 transition-colors shadow-sm"
                  >
                    <UIcon name="i-heroicons-calendar-days" class="w-3.5 h-3.5" />
                    ดูตารางนำเสนอผลงาน
                  </NuxtLink>
                  <a
                    :href="bookOfAbstractsPdfUrl"
                    download="TSHE-CON-2026-Book-of-Abstracts.pdf"
                    class="inline-flex items-center gap-1.5 rounded-lg bg-sky-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-sky-800 transition-colors shadow-sm"
                  >
                    <UIcon name="i-heroicons-book-open" class="w-3.5 h-3.5" />
                    เล่มรวมบทคัดย่อ (158 หน้า)
                  </a>
                  <a
                    :href="programPdfUrl"
                    download="TSHE-CON-2026-Program.pdf"
                    class="inline-flex items-center gap-1.5 rounded-lg border border-meadow-300 bg-white px-3 py-1.5 text-xs font-bold text-meadow-800 hover:bg-meadow-50 transition-colors shadow-sm"
                  >
                    <UIcon name="i-heroicons-arrow-down-tray" class="w-3.5 h-3.5 text-meadow-600" />
                    กำหนดการ (18 หน้า)
                  </a>
                </div>
                <div v-if="item.awardsLink" class="mt-2.5 flex flex-wrap items-center gap-2">
                  <NuxtLink
                    to="/awards"
                    class="inline-flex items-center gap-1.5 rounded-lg bg-meadow-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-meadow-800 transition-colors shadow-sm"
                  >
                    <UIcon name="i-heroicons-trophy" class="w-3.5 h-3.5 text-amber-300" />
                    ดูประกาศผลรางวัล
                  </NuxtLink>
                  <a
                    :href="awardResultsPdfUrl"
                    download="TSHE-CON-2026-Award-Results.pdf"
                    class="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-950 hover:bg-amber-100 transition-colors shadow-sm"
                  >
                    <UIcon name="i-heroicons-arrow-down-tray" class="w-3.5 h-3.5 text-amber-700" />
                    ดาวน์โหลดประกาศผล (PDF)
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════ VENUE — Building Photo Card ═══════════ -->
    <section class="py-24 bg-gradient-to-b from-white to-meadow-50/50">
      <div class="max-w-5xl mx-auto px-6">
        <div class="text-center mb-12">
          <span class="text-xs font-bold tracking-[0.2em] uppercase text-sky-600 mb-3 block">Venue</span>
          <h2 class="font-display text-3xl sm:text-4xl font-bold text-meadow-900">สถานที่จัดงาน</h2>
          <div class="w-16 h-1.5 bg-gradient-to-r from-meadow-400 to-sky-400 rounded-full mx-auto mt-5" />
        </div>

        <div class="grid lg:grid-cols-[1.12fr_0.88fr] gap-8 lg:gap-12 items-start">
          <div class="relative rounded-3xl overflow-hidden shadow-2xl shadow-meadow-200/40 aspect-[16/10] lg:aspect-[4/3]">
            <img
              src="/images/technopark-building.jpg"
              alt="อาคาร 99 อุทยานเทคโนโลยี มจพ."
              class="w-full h-full object-cover"
            />
            <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-meadow-950/75 via-meadow-950/20 to-transparent p-5 sm:p-6 text-white">
              <div class="text-xs font-semibold tracking-wider uppercase text-meadow-200 mb-1">Conference Hall</div>
              <div class="font-display text-2xl font-bold">อาคาร 99</div>
            </div>
          </div>

          <div class="rounded-3xl border border-meadow-100 bg-white shadow-xl shadow-meadow-100/30 p-8 md:p-10 lg:p-12 flex flex-col justify-center lg:min-h-[420px]">
            <div class="font-display text-2xl font-bold text-meadow-800 mb-2 leading-snug">
              อุทยานเทคโนโลยี มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ
            </div>
            <div class="text-sm text-sky-600 font-semibold mb-6">KMUTNB Technopark</div>

            <div class="space-y-4">
              <div class="flex items-start gap-3">
                <div class="flex-shrink-0 w-10 h-10 rounded-xl bg-meadow-100 text-meadow-700 flex items-center justify-center">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div class="text-xs uppercase tracking-wider text-gray-500 font-semibold">สถานที่</div>
                  <div class="text-meadow-800 font-semibold">
                    อาคาร 99 อุทยานเทคโนโลยี มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ
                  </div>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <div class="flex-shrink-0 w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div class="text-xs uppercase tracking-wider text-gray-500 font-semibold">วันจัดงาน</div>
                  <div class="text-meadow-800 font-semibold">12 — 13 พฤศจิกายน 2569</div>
                </div>
              </div>
            </div>

            <NuxtLink to="/venue"
              class="mt-8 inline-flex items-center gap-2 self-start px-6 py-3 rounded-2xl bg-meadow-50 text-meadow-700 font-semibold hover:bg-meadow-100 hover:scale-[1.02] transition-all duration-300 border border-meadow-200">
              ดูแผนที่และการเดินทาง
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════ PARTNERS — Organizers & Sponsors ═══════════ -->
    <section class="py-20 bg-white border-y border-meadow-100">
      <div class="max-w-6xl mx-auto px-6">
        <div class="max-w-2xl mx-auto text-center mb-12">
          <h2 class="font-display text-3xl sm:text-4xl font-bold text-meadow-900 leading-tight">
            ผู้จัดงานและผู้สนับสนุน
          </h2>
          <p class="mt-4 text-sm sm:text-base text-gray-600 leading-relaxed">
            เครือข่ายความร่วมมือที่สนับสนุนการประชุมวิชาการ TSHE-CON 2026
          </p>
        </div>

        <div class="space-y-12">
          <div>
            <div class="mb-5 flex items-center gap-3">
              <h3 class="text-sm font-bold text-meadow-900">ผู้จัดงาน</h3>
              <div class="h-px flex-1 bg-meadow-100" />
            </div>

            <div class="grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4">
              <div
                v-for="organizer in organizers"
                :key="organizer.name"
                class="group flex min-h-[132px] flex-col items-center justify-center rounded-2xl border border-meadow-100 bg-white px-4 py-5 text-center shadow-sm shadow-meadow-100/40 transition-all duration-300 hover:-translate-y-0.5 hover:border-meadow-300 hover:shadow-lg"
              >
                <div
                  class="mb-3 flex items-center justify-center"
                  :class="organizer.logoSize === 'large' ? 'h-20 w-32' : 'h-14 w-24'"
                >
                  <img
                    v-if="organizer.logo"
                    :src="organizer.logo"
                    :alt="`${organizer.name} logo`"
                    class="object-contain"
                    :class="organizer.logoSize === 'large' ? 'max-h-20 max-w-32' : 'max-h-14 max-w-24'"
                    loading="lazy"
                    referrerpolicy="no-referrer"
                  />
                  <div
                    v-else
                    class="flex h-14 w-14 items-center justify-center rounded-xl border bg-gradient-to-br text-sm font-black leading-none"
                    :class="organizer.logoClass"
                  >
                    {{ organizer.mark }}
                  </div>
                </div>
                <div class="text-sm font-bold leading-snug text-meadow-950">
                  {{ organizer.name }}
                </div>
              </div>
            </div>
          </div>

          <div>
            <div class="mb-5 flex items-center gap-3">
              <h3 class="text-sm font-bold text-meadow-900">ผู้สนับสนุน</h3>
              <div class="h-px flex-1 bg-meadow-100" />
            </div>

            <div class="relative">
              <div class="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent" />
              <div class="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent" />

              <div class="-mx-6 overflow-x-auto px-6 pb-4 snap-x snap-mandatory [scrollbar-width:thin]">
                <div class="flex min-w-max gap-3">
                  <div
                    v-for="(sponsor, i) in supportingSponsors"
                    :key="'supporting-sponsor-' + i"
                    class="group flex h-24 w-40 flex-shrink-0 snap-start items-center justify-center rounded-2xl border border-stone-200 bg-white px-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-lg"
                    :aria-label="sponsor.name"
                  >
                    <div class="flex items-center gap-2">
                      <div
                        class="flex h-9 w-9 items-center justify-center rounded-lg border bg-gradient-to-br text-[11px] font-black leading-none"
                        :class="sponsor.logoClass"
                      >
                        {{ sponsor.mark }}
                      </div>
                      <div class="max-w-[5.8rem] text-left text-xs font-black leading-tight text-stone-700">
                        {{ sponsor.name }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <HomeRegistrationModal v-model="showRegModal" />

    <!-- Modal for Lightbox Zoom of the Poster -->
    <UModal v-model="showPosterModal" :ui="{ width: 'sm:max-w-4xl' }">
      <div class="overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div class="flex items-center justify-between border-b border-stone-200 px-6 py-4 bg-stone-50">
          <div>
            <div class="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600">
              <UIcon name="i-heroicons-clock" class="w-3.5 h-3.5" />
              ขยายเวลาเปิดรับบทคัดย่อถึง 30 ตุลาคม 2569
            </div>
            <h3 class="text-base sm:text-lg font-bold text-stone-900 mt-0.5">
              โปสเตอร์ประชาสัมพันธ์ TSHE-CON 2026
            </h3>
          </div>
          <div class="flex items-center gap-2">
            <a
              :href="posterImage"
              download="TSHE-CON-2026-Poster.png"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-meadow-600 text-white text-xs font-semibold hover:bg-meadow-700 transition-colors"
            >
              <UIcon name="i-heroicons-arrow-down-tray" class="w-4 h-4" />
              <span class="hidden sm:inline">ดาวน์โหลด</span>
            </a>
            <button
              type="button"
              class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-stone-200 text-stone-700 hover:bg-stone-300 transition-colors"
              aria-label="ปิด"
              @click="showPosterModal = false"
            >
              <UIcon name="i-heroicons-x-mark" class="h-5 w-5" />
            </button>
          </div>
        </div>

        <div class="p-4 sm:p-6 bg-stone-950 flex items-center justify-center max-h-[80vh] overflow-auto">
          <img
            :src="posterImage"
            alt="โปสเตอร์ TSHE-CON 2026 ขนาดเต็ม"
            class="max-h-[75vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
          />
        </div>

        <div class="p-4 sm:p-5 bg-white border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-600">
          <span>สามารถสแกน QR Code บนโปสเตอร์เพื่อดูกำหนดการและส่งผลงาน หรือคลิกปุ่มส่งผลงานบนเว็บไซต์</span>
          <div class="flex items-center gap-3">
            <button
              type="button"
              @click="goToAuthorDashboard(); showPosterModal = false"
              class="font-semibold text-meadow-700 hover:underline"
            >
              ไปที่ระบบส่งผลงาน &rarr;
            </button>
          </div>
        </div>
      </div>
    </UModal>
  </div>
</template>

<script setup lang="ts">
import { AWARD_RESULTS_PDF_PATH, awardCategories } from "~/utils/awards-data";
import { PARTICIPANT_CERTIFICATES_URL } from "~/utils/conference-links";
import { BOOK_OF_ABSTRACTS_PDF_PATH, PROGRAM_PDF_PATH } from "~/utils/program-data";

const appBaseUrl = useRuntimeConfig().app.baseURL.replace(/\/$/, "");
const heroImage = `${appBaseUrl}/images/tshe-con-low-carbon-tech-hero-20260811.png`;
const wellbeingImage = `${appBaseUrl}/images/tshe-con-wellbeing-family-20260811.png`;
const posterImage = `${appBaseUrl}/images/poster-envicon2026.png`;
const programPdfUrl = `${appBaseUrl}${PROGRAM_PDF_PATH}`;
const bookOfAbstractsPdfUrl = `${appBaseUrl}${BOOK_OF_ABSTRACTS_PDF_PATH}`;
const awardResultsPdfUrl = `${appBaseUrl}${AWARD_RESULTS_PDF_PATH}`;

const authStore = useAuthStore();
const showRegModal = ref(false);
const showPosterModal = ref(false);

const goToAuthorDashboard = async () => {
  if (!authStore.initialized) {
    authStore.loadFromStorage();
  }

  await navigateTo(authStore.isLoggedIn ? "/dashboard" : "/auth/login?redirect=/dashboard");
};

// ── Countdown ──
const EVENT_DATE = new Date('2026-11-12T08:00:00+07:00').getTime()

const pad = (n: number) => String(n).padStart(2, '0')

const getCountdown = () => {
  const diff = Math.max(0, EVENT_DATE - Date.now())
  const days = Math.floor(diff / 86400000)
  const hours = Math.floor((diff % 86400000) / 3600000)
  const minutes = Math.floor((diff % 3600000) / 60000)
  const seconds = Math.floor((diff % 60000) / 1000)
  return [
    { value: String(days), label: 'วัน' },
    { value: pad(hours), label: 'ชั่วโมง' },
    { value: pad(minutes), label: 'นาที' },
    { value: pad(seconds), label: 'วินาที' },
  ]
}

const countdown = useState("home-countdown", () => getCountdown())

onMounted(() => {
  countdown.value = getCountdown()
  const timer = setInterval(() => { countdown.value = getCountdown() }, 1000)
  onUnmounted(() => clearInterval(timer))
})

const stats = [
  {
    value: "12–13",
    label: "พ.ย. 2569",
    cardClass: "bg-gradient-to-br from-meadow-500 to-meadow-600 border-meadow-500 text-white shadow-lg shadow-meadow-200/50",
    valueClass: "text-white",
    labelClass: "text-meadow-100",
  },
  {
    value: "7",
    label: "Research Tracks",
    cardClass: "bg-white border-meadow-200 shadow-md hover:shadow-xl",
    valueClass: "text-sky-600",
    labelClass: "text-gray-500",
  },
  {
    value: "2",
    label: "วัน",
    cardClass: "bg-gradient-to-br from-amber-400 to-orange-400 border-amber-400 text-white shadow-lg shadow-amber-200/50",
    valueClass: "text-white",
    labelClass: "text-amber-100",
  },
];

const tracks = [
  {
    th: "วิทยาศาสตร์สิ่งแวดล้อมและการควบคุมมลพิษ",
    thLines: ["วิทยาศาสตร์สิ่งแวดล้อม", "และการควบคุมมลพิษ"],
    en: "Environmental Science and Pollution Control",
    icon: "i-heroicons-beaker",
    tag: "Pollution Control",
    bg: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=1200&q=80&auto=format&fit=crop",
  },
  {
    th: "การจัดการระบบนิเวศและทรัพยากรธรรมชาติ",
    thLines: ["การจัดการระบบนิเวศ", "และทรัพยากรธรรมชาติ"],
    en: "Ecosystem and Natural Resource Management",
    icon: "i-heroicons-globe-alt",
    tag: "Ecosystem",
    bg: heroImage,
  },
  {
    th: "เศรษฐกิจหมุนเวียนและการใช้ทรัพยากรอย่างคุ้มค่า",
    thLines: ["เศรษฐกิจหมุนเวียน", "และการใช้ทรัพยากรอย่างคุ้มค่า"],
    en: "Circular Economy and Resource Efficiency",
    icon: "i-heroicons-arrow-path",
    tag: "Circular Economy",
    bg: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=1200&q=80&auto=format&fit=crop",
  },
  {
    th: "การเปลี่ยนแปลงสภาพภูมิอากาศและเทคโนโลยีคาร์บอนต่ำ",
    thLines: ["การเปลี่ยนแปลงสภาพภูมิอากาศ", "และเทคโนโลยีคาร์บอนต่ำ"],
    en: "Climate Change and Low-Carbon Technology",
    icon: "i-heroicons-cloud",
    tag: "Climate Action",
    bg: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&q=80&auto=format&fit=crop",
  },
  {
    th: "เทคโนโลยีดิจิทัลและระบบอัจฉริยะเพื่อการติดตามสิ่งแวดล้อม",
    thLines: ["เทคโนโลยีดิจิทัลและระบบอัจฉริยะ", "เพื่อการติดตามสิ่งแวดล้อม"],
    en: "Digital Technology and Intelligent Systems for Environmental Monitoring",
    icon: "i-heroicons-cpu-chip",
    tag: "Smart Monitoring",
    bg: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80&auto=format&fit=crop",
  },
  {
    th: "เมืองยั่งยืน อุตสาหกรรมสีเขียว และการจัดการสิ่งแวดล้อม",
    thLines: ["เมืองยั่งยืน อุตสาหกรรมสีเขียว", "และการจัดการสิ่งแวดล้อม"],
    en: "Sustainable Cities, Green Industry, and Environmental Management",
    icon: "i-heroicons-building-office-2",
    tag: "Green City",
    bg: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&q=80&auto=format&fit=crop",
  },
  {
    th: "สิ่งแวดล้อมและสุขภาพ",
    en: "Environment and Health",
    icon: "i-heroicons-heart",
    tag: "Well-being",
    bg: wellbeingImage,
  },
];

const timeline = [
  {
    title: "เปิดรับบทคัดย่อ (Abstract Submission)",
    date: "1 เมษายน — 30 ตุลาคม 2569",
    highlight: false,
    icon: "i-heroicons-pencil-square"
  },
  {
    title: "ประกาศผลการพิจารณาบทคัดย่อ",
    date: "4 พฤศจิกายน 2569",
    highlight: false,
    icon: "i-heroicons-megaphone"
  },
  {
    title: "เปิดรับบทความฉบับสมบูรณ์",
    date: "4 พฤศจิกายน 2569",
    highlight: false,
    icon: "i-heroicons-document-text"
  },
  {
    title: "ประกาศโปรแกรมการนำเสนอผลงาน",
    date: "6 พฤศจิกายน 2569",
    highlight: false,
    programLink: true,
    icon: "i-heroicons-calendar-days"
  },
  {
    title: "วันจัดงานประชุม",
    date: "12 — 13 พฤศจิกายน 2569",
    highlight: false,
    programLink: true,
    icon: "i-heroicons-academic-cap"
  },
  {
    title: "ประกาศผลรางวัลการนำเสนอผลงานวิชาการ",
    date: "13 พฤศจิกายน 2569",
    highlight: false,
    awardsLink: true,
    icon: "i-heroicons-trophy"
  },
  {
    title: "ปิดรับบทความฉบับเต็มเพื่อลง Proceeding",
    date: "20 พฤศจิกายน 2569",
    highlight: false,
    badge: "ปิดรับแล้ว",
    icon: "i-heroicons-document-check"
  },
];

const organizers = [
  {
    mark: "TSHE",
    name: "สมาคมสถาบันอุดมศึกษาสิ่งแวดล้อมไทย",
    role: "Host Association",
    logo: `${appBaseUrl}/images/tshe-logo.png`,
    logoClass: "from-meadow-600 to-sky-600 text-white",
  },
  {
    mark: "KMUTNB",
    name: "มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ",
    role: "Host University",
    logo: "https://www.kmutnb.ac.th/getattachment/about/symbols/logo_kmutnb_invention_to_innovation_2020-(2).jpg.aspx",
    logoSize: "large",
    logoClass: "from-amber-300 to-orange-400 text-meadow-950",
  },
  {
    mark: "สสส",
    name: "สำนักงานกองทุนสนับสนุนการสร้างเสริมสุขภาพ",
    role: "Health Promotion Partner",
    logo: "https://www.thaihealth.or.th/logo.png",
    logoClass: "from-orange-400 to-emerald-400 text-white",
  },
  {
    mark: "วศ.",
    name: "กรมวิทยาศาสตร์บริการ",
    role: "Department of Science Service",
    logo: `${appBaseUrl}/images/dss-logo.jpg`,
    logoClass: "from-lime-500 to-amber-400 text-white",
  },
  {
    mark: "TP",
    name: "อุทยานเทคโนโลยี",
    role: "Technology Park",
    logo: "https://technopark.kmutnb.ac.th/static/uploads/froala/images/2023-8-22-t-1695347183511.png",
    logoSize: "large",
    logoClass: "from-sky-500 to-cyan-400 text-white",
  },
];

const supportingSponsors = [
  {
    mark: "Soon",
    name: "Coming soon",
    tier: "Coming soon",
    logoClass: "from-sky-500 to-cyan-400 text-white",
  },
  {
    mark: "Soon",
    name: "Coming soon",
    tier: "Coming soon",
    logoClass: "from-meadow-500 to-emerald-400 text-white",
  },
  {
    mark: "Soon",
    name: "Coming soon",
    tier: "Coming soon",
    logoClass: "from-stone-700 to-slate-500 text-white",
  },
  {
    mark: "Soon",
    name: "Coming soon",
    tier: "Coming soon",
    logoClass: "from-amber-300 to-yellow-200 text-meadow-950",
  },
  {
    mark: "Soon",
    name: "Coming soon",
    tier: "Coming soon",
    logoClass: "from-cyan-500 to-sky-400 text-white",
  },
  {
    mark: "Soon",
    name: "Coming soon",
    tier: "Coming soon",
    logoClass: "from-emerald-500 to-teal-400 text-white",
  },
  {
    mark: "Soon",
    name: "Coming soon",
    tier: "Coming soon",
    logoClass: "from-lime-400 to-green-500 text-meadow-950",
  },
  {
    mark: "Soon",
    name: "Coming soon",
    tier: "Coming soon",
    logoClass: "from-indigo-500 to-sky-500 text-white",
  },
  {
    mark: "Soon",
    name: "Coming soon",
    tier: "Coming soon",
    logoClass: "from-amber-400 to-orange-300 text-meadow-950",
  },
  {
    mark: "Soon",
    name: "Coming soon",
    tier: "Coming soon",
    logoClass: "from-slate-700 to-sky-600 text-white",
  },
  {
    mark: "Soon",
    name: "Coming soon",
    tier: "Coming soon",
    logoClass: "from-blue-500 to-cyan-300 text-white",
  },
  {
    mark: "Soon",
    name: "Coming soon",
    tier: "Coming soon",
    logoClass: "from-meadow-600 to-emerald-400 text-white",
  },
  {
    mark: "Soon",
    name: "Coming soon",
    tier: "Coming soon",
    logoClass: "from-violet-500 to-fuchsia-400 text-white",
  },
  {
    mark: "Soon",
    name: "Coming soon",
    tier: "Coming soon",
    logoClass: "from-stone-600 to-amber-400 text-white",
  },
];

// Stable decoration positions keep SSR and hydration output identical.
const seededRange = (index: number, salt: number, min: number, max: number) => {
  const value = Math.sin(index * 73.13 + salt * 19.37) * 10000;
  const fraction = value - Math.floor(value);
  return min + fraction * (max - min);
};

const bubbleStyle = (i: number) => {
  const size = seededRange(i, 1, 12, 55);
  const left = seededRange(i, 2, -5, 100);
  const delay = seededRange(i, 3, 0, 20);
  const duration = seededRange(i, 4, 12, 28);
  return {
    width: `${size}px`,
    height: `${size}px`,
    left: `${left}%`,
    bottom: `-${size}px`,
    animationDelay: `${delay}s`,
    animationDuration: `${duration}s`,
  };
};

const grassStyle = (i: number) => {
  const left = (i / 60) * 100 + seededRange(i, 5, -1, 1);
  const height = seededRange(i, 6, 30, 80);
  const delay = seededRange(i, 7, 0, 4);
  const hue = seededRange(i, 8, 100, 150);
  return {
    left: `${left}%`,
    height: `${height}px`,
    animationDelay: `${delay}s`,
    background: `linear-gradient(to top, hsl(${hue}, 55%, 45%), hsl(${hue}, 60%, 55%))`,
  };
};

const flowerStyle = (i: number) => {
  const left = seededRange(i, 9, 2, 95);
  const bottom = seededRange(i, 10, 0, 12);
  const delay = seededRange(i, 11, 0, 5);
  const size = seededRange(i, 12, 14, 22);
  return {
    left: `${left}%`,
    bottom: `${bottom}%`,
    animationDelay: `${delay}s`,
    fontSize: `${size}px`,
  };
};

const ctaBubbleStyle = (i: number) => {
  const size = seededRange(i, 13, 20, 80);
  const top = seededRange(i, 14, -20, 80);
  const left = seededRange(i, 15, -10, 100);
  return {
    width: `${size}px`,
    height: `${size}px`,
    top: `${top}%`,
    left: `${left}%`,
  };
};

const sectionBubbleStyle = (i: number) => {
  const size = seededRange(i, 16, 40, 120);
  const left = seededRange(i, 17, -5, 95);
  const delay = seededRange(i, 18, 0, 15);
  return {
    width: `${size}px`,
    height: `${size}px`,
    left: `${left}%`,
    bottom: `-${size}px`,
    animationDelay: `${delay}s`,
  };
};

const timelineBubbleStyle = (i: number) => {
  const size = seededRange(i, 19, 15, 50);
  const left = seededRange(i, 20, -5, 100);
  const delay = seededRange(i, 21, 0, 18);
  return {
    width: `${size}px`,
    height: `${size}px`,
    left: `${left}%`,
    bottom: `-${size}px`,
    animationDelay: `${delay}s`,
  };
};
</script>

<style scoped>
/* ── Hero photo ── */
.hero-photo {
  animation: kenBurns 28s ease-in-out infinite alternate;
}

@keyframes kenBurns {
  0% {
    transform: scale(1) translate(0, 0);
  }

  100% {
    transform: scale(1.08) translate(-1%, -1%);
  }
}

.hero-vignette {
  background: radial-gradient(ellipse at 50% 45%, transparent 25%, rgba(2, 44, 34, 0.55) 100%);
  pointer-events: none;
}

/* ── Bubbles ── */
.bubbles-container {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 5;
}

.bubble {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.6), rgba(255, 255, 255, 0.1) 50%, rgba(134, 239, 172, 0.08));
  border: 1px solid rgba(255, 255, 255, 0.3);
  animation: bubbleRise linear infinite;
  box-shadow: inset -2px -2px 6px rgba(255, 255, 255, 0.2), 0 0 8px rgba(134, 239, 172, 0.1);
}

.bubble--hero {
  background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.35), rgba(255, 255, 255, 0.05) 60%, transparent);
  border-color: rgba(255, 255, 255, 0.18);
  box-shadow: inset -1px -1px 4px rgba(255, 255, 255, 0.15), 0 0 12px rgba(255, 255, 255, 0.06);
}

@keyframes bubbleRise {
  0% {
    transform: translateY(0) translateX(0) scale(1);
    opacity: 0;
  }

  10% {
    opacity: 0.8;
  }

  50% {
    transform: translateY(-50vh) translateX(20px) scale(1.05);
  }

  90% {
    opacity: 0.5;
  }

  100% {
    transform: translateY(-110vh) translateX(-10px) scale(0.9);
    opacity: 0;
  }
}

/* Section bubbles */
.bubble-slow {
  position: absolute;
  border-radius: 50%;
  animation: bubbleRiseSlow linear infinite;
  pointer-events: none;
}

@keyframes bubbleRiseSlow {
  0% {
    transform: translateY(0);
    opacity: 0;
  }

  10% {
    opacity: 0.6;
  }

  90% {
    opacity: 0.3;
  }

  100% {
    transform: translateY(-120vh);
    opacity: 0;
  }
}

/* Timeline bubbles */
.bubble-timeline {
  animation: bubbleRiseTimeline linear infinite;
  pointer-events: none;
}

@keyframes bubbleRiseTimeline {
  0% {
    transform: translateY(0) scale(1);
    opacity: 0;
  }

  10% {
    opacity: 0.5;
  }

  90% {
    opacity: 0.2;
  }

  100% {
    transform: translateY(-100vh) scale(0.8);
    opacity: 0;
  }
}

/* ── Grass ── */
.grass-container {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 100px;
  pointer-events: none;
  z-index: 3;
}

.grass-blade {
  position: absolute;
  bottom: 0;
  width: 4px;
  border-radius: 2px 2px 0 0;
  transform-origin: bottom center;
  animation: sway 3s ease-in-out infinite;
}

@keyframes sway {

  0%,
  100% {
    transform: rotate(-5deg);
  }

  50% {
    transform: rotate(5deg);
  }
}

/* ── Flowers ── */
.flower {
  position: absolute;
  z-index: 4;
  animation: flowerBob 4s ease-in-out infinite;
}

.flower-head {
  display: block;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
}

@keyframes flowerBob {

  0%,
  100% {
    transform: translateY(0) rotate(-3deg);
  }

  50% {
    transform: translateY(-5px) rotate(3deg);
  }
}

/* ── Clouds ── */
.cloud {
  position: absolute;
  background: white;
  border-radius: 50%;
  opacity: 0.6;
  filter: blur(1px);
}

.cloud::before,
.cloud::after {
  content: '';
  position: absolute;
  background: white;
  border-radius: 50%;
}

.cloud--1 {
  width: 120px;
  height: 40px;
  top: 8%;
  left: -5%;
  animation: cloudDrift 45s linear infinite;
}

.cloud--1::before {
  width: 60px;
  height: 50px;
  top: -25px;
  left: 20px;
}

.cloud--1::after {
  width: 80px;
  height: 45px;
  top: -20px;
  left: 50px;
}

.cloud--2 {
  width: 100px;
  height: 35px;
  top: 12%;
  left: 30%;
  opacity: 0.4;
  animation: cloudDrift 60s linear infinite;
  animation-delay: -20s;
}

.cloud--2::before {
  width: 50px;
  height: 40px;
  top: -20px;
  left: 15px;
}

.cloud--2::after {
  width: 65px;
  height: 38px;
  top: -18px;
  left: 40px;
}

.cloud--3 {
  width: 90px;
  height: 30px;
  top: 5%;
  left: 65%;
  opacity: 0.3;
  animation: cloudDrift 55s linear infinite;
  animation-delay: -35s;
}

.cloud--3::before {
  width: 45px;
  height: 35px;
  top: -18px;
  left: 12px;
}

.cloud--3::after {
  width: 55px;
  height: 32px;
  top: -15px;
  left: 35px;
}

@keyframes cloudDrift {
  from {
    transform: translateX(-200px);
  }

  to {
    transform: translateX(calc(100vw + 200px));
  }
}

/* ── Sun pulse ── */
@keyframes sun-pulse {

  0%,
  100% {
    transform: scale(1);
    opacity: 0.6;
  }

  50% {
    transform: scale(1.1);
    opacity: 0.8;
  }
}

/* ── Hero fade-in ── */
.hero-fade {
  opacity: 0;
  transform: translateY(24px);
  animation: fadeUp 0.8s ease-out forwards;
}

.hero-fade--1 {
  animation-delay: 0.15s;
}

.hero-fade--2 {
  animation-delay: 0.3s;
}

.hero-fade--3 {
  animation-delay: 0.5s;
}

.hero-fade--4 {
  animation-delay: 0.6s;
}

.hero-fade--5 {
  animation-delay: 0.75s;
}

.hero-fade--6 {
  animation-delay: 0.9s;
}

.hero-fade--7 {
  animation-delay: 1.1s;
}

@keyframes fadeUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ── Countdown ── */
.countdown-unit {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: rgba(255, 255, 255, 0.55);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.7);
  border-radius: 1rem;
  padding: 0.75rem 1.25rem;
  min-width: 4.5rem;
  box-shadow: 0 4px 16px rgba(5, 150, 105, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.8);
}

.countdown-unit--hero {
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(14px);
  border-color: rgba(255, 255, 255, 0.25);
  box-shadow: 0 8px 24px rgba(2, 44, 34, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.15);
}

.countdown-value {
  font-family: 'Outfit', sans-serif;
  font-size: clamp(1.75rem, 5vw, 2.75rem);
  font-weight: 800;
  line-height: 1;
  background: linear-gradient(135deg, #059669, #0284c7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-variant-numeric: tabular-nums;
}

.countdown-value--hero {
  background: linear-gradient(135deg, #ffffff, #bbf7d0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0 2px 8px rgba(2, 44, 34, 0.35));
}

.countdown-label {
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #6b7280;
  margin-top: 0.25rem;
}

.countdown-label--hero {
  color: rgba(255, 255, 255, 0.85);
}

/* ── Scroll indicator ── */
.scroll-line {
  animation: scrollPulse 2s ease-in-out infinite;
}

@keyframes scrollPulse {

  0%,
  100% {
    opacity: 0.3;
    transform: scaleY(1);
  }

  50% {
    opacity: 0.8;
    transform: scaleY(1.3);
  }
}
</style>
