<script setup lang="ts">
import { PARTICIPANT_CERTIFICATES_URL } from "~/utils/conference-links";
</script>

<template>
  <footer class="bg-gray-900 text-gray-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- About -->
        <div>
          <h3 class="text-white font-bold text-lg mb-4">TSHE-CON 2026</h3>
          <p class="text-sm leading-relaxed">
            การประชุมวิชาการระดับชาติ ครั้งที่ 5<br />
            สมาคมสถาบันอุดมศึกษาสิ่งแวดล้อมไทย
          </p>
          <p class="text-sm mt-2">12-13 พฤศจิกายน 2569</p>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="text-white font-bold text-lg mb-4">ลิงก์ด่วน</h3>
          <ul class="space-y-2 text-sm">
            <li><NuxtLink to="/awards" class="hover:text-primary-400 transition-colors">ประกาศผลรางวัลการนำเสนอ</NuxtLink></li>
            <li>
              <a
                :href="PARTICIPANT_CERTIFICATES_URL"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 hover:text-primary-400 transition-colors"
              >
                ใบประกาศนียบัตรผู้เข้าร่วมงาน
                <UIcon name="i-heroicons-arrow-top-right-on-square" class="w-3.5 h-3.5 opacity-75" />
              </a>
            </li>
            <li><NuxtLink to="/about" class="hover:text-primary-400 transition-colors">เกี่ยวกับการประชุม</NuxtLink></li>
            <li><NuxtLink to="/program" class="hover:text-primary-400 transition-colors">โปรแกรมการประชุม (12–13 พ.ย.)</NuxtLink></li>
            <li><NuxtLink to="/important-dates" class="hover:text-primary-400 transition-colors">กำหนดการสำคัญและสถานที่</NuxtLink></li>
            <li><NuxtLink to="/presenter-guidelines" class="hover:text-primary-400 transition-colors">คำแนะนำสำหรับผู้นำเสนอ</NuxtLink></li>
            <li><NuxtLink to="/guidelines" class="hover:text-primary-400 transition-colors">ดาวน์โหลด</NuxtLink></li>
            <li><NuxtLink to="/registration" class="hover:text-primary-400 transition-colors">ลงทะเบียน</NuxtLink></li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h3 class="text-white font-bold text-lg mb-4">ติดต่อเรา</h3>
          <ul class="space-y-2 text-sm">
            <li>📧 fiit@technopark.kmutnb.ac.th</li>
            <li>☎ 064-787-9444 คุณรมณ</li>
            <li>📍 อาคาร 99 อุทยานเทคโนโลยี มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ</li>
            <li>🌐 technopark.kmutnb.ac.th/envicon2026</li>
          </ul>
        </div>
      </div>

      <div class="border-t border-gray-700 mt-8 pt-8 text-center text-sm">
        <p>© 2569 TSHE-CON 2026 — สมาคมสถาบันอุดมศึกษาสิ่งแวดล้อมไทย</p>
      </div>
    </div>
  </footer>
</template>
