<template>
  <div class="about-page overflow-x-clip">
    <!-- Hero -->
    <section class="relative pt-20 pb-12 px-6">
      <div class="max-w-page mx-auto text-center relative">
        <p class="hero-reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-badge bg-dialog-snow border border-dialog-ash/25 text-dialog-graphite text-[13px] font-medium">
          <span class="w-1.5 h-1.5 rounded-full bg-dialog-tangerine"></span>
          Tentang Kami
        </p>
        <h1 class="hero-reveal mt-5 font-display font-light text-[42px] sm:text-heading-lg text-dialog-carbon tracking-tightneg leading-[1.15]">
          Kami membantu UMKM <span class="italic">jualan lebih pintar</span>
        </h1>
        <p class="hero-reveal mt-4 text-[16px] text-dialog-stone max-w-xl mx-auto">WaJadi lahir dari satu keyakinan sederhana: teknologi canggih tidak seharusnya menjadi penghalang bagi pemilik usaha kecil untuk berkembang.</p>
      </div>
    </section>

    <!-- Mission -->
    <section class="max-w-4xl mx-auto px-6 pb-20">
      <div class="reveal-up bg-dialog-snow rounded-card shadow-subtle border border-dialog-ash/20 p-10 md:p-12 relative overflow-hidden">
        <div class="absolute top-6 right-6 w-40 h-40 rounded-full bg-dialog-tangerine/10"></div>
        <span class="inline-flex px-3.5 py-1.5 rounded-badge bg-dialog-fog text-dialog-graphite text-[12px] font-medium relative">Misi Kami</span>
        <h2 class="mt-4 font-display text-heading font-light text-dialog-carbon relative">Teknologi canggih, tanpa kerumitan</h2>
        <p class="mt-4 text-[16px] text-dialog-stone leading-relaxed relative">
          Setiap pemilik UMKM di Indonesia berhak memanfaatkan <strong class="text-dialog-carbon font-medium">kecerdasan buatan</strong> untuk menjual lebih banyak, melayani lebih baik, dan kerja lebih sedikit. Kami menghadirkan chat-based commerce yang canggih namun <strong class="text-dialog-carbon font-medium">sangat mudah dipakai</strong> — tanpa coding, tanpa biaya besar, tanpa ribet.
        </p>
      </div>
    </section>

    <!-- Values -->
    <section class="max-w-page mx-auto px-6 pb-20">
      <div class="text-center reveal-up">
        <span class="inline-flex px-3.5 py-1.5 rounded-badge bg-dialog-snow border border-dialog-ash/25 text-dialog-graphite text-[12px] font-medium">Nilai Kami</span>
        <h2 class="mt-4 font-display font-light text-[34px] sm:text-heading-lg text-dialog-carbon tracking-tightneg leading-[1.15]">Yang kami percaya</h2>
      </div>
      <div class="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <div v-for="(v, i) in values" :key="v.title" class="value-card reveal-up bg-dialog-snow rounded-card shadow-subtle border border-dialog-ash/20 p-8 hover:shadow-subtle-2 hover:-translate-y-0.5 transition-all duration-300" :style="{ transitionDelay: (i % 3) * 60 + 'ms' }">
          <div class="w-11 h-11 rounded-xl bg-dialog-fog flex items-center justify-center mb-5">
            <svg class="w-5 h-5 text-dialog-carbon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" :d="v.icon"/></svg>
          </div>
          <h3 class="font-display text-[19px] font-normal text-dialog-carbon">{{ v.title }}</h3>
          <p class="mt-2.5 text-[14px] text-dialog-stone leading-relaxed">{{ v.desc }}</p>
        </div>
      </div>
    </section>

    <!-- Story / Numbers -->
    <section class="max-w-page mx-auto px-6 pb-20">
      <div class="grid md:grid-cols-2 gap-14 items-center">
        <div class="reveal-up">
          <span class="inline-flex px-3.5 py-1.5 rounded-badge bg-dialog-snow border border-dialog-ash/25 text-dialog-graphite text-[12px] font-medium">Kisah Kami</span>
          <h2 class="mt-4 font-display text-heading font-light text-dialog-carbon">Dari sebuah percakapan</h2>
          <p class="mt-4 text-[15.5px] text-dialog-stone leading-relaxed">
            WaJadi dimulai dari pengalaman kami sendiri: sulitnya melayani ratusan chat pelanggan, mengelola katalog di banyak platform, dan memverifikasi transfer satu per satu. Kami membangun solusi yang kami harapkan ada sejak dulu — dan ternyata ribuan UMKM butuh hal yang sama.
          </p>
          <p class="mt-4 text-[15.5px] text-dialog-stone leading-relaxed">
            Kini WaJadi telah membantu <strong class="text-dialog-carbon font-medium">ratusan toko</strong> melayani pelanggan lebih cepat, menjual lebih banyak, dan menikmati waktu luang yang dulu hilang.
          </p>
        </div>
        <div class="reveal-up grid grid-cols-2 gap-5">
          <div v-for="(num, i) in numbers" :key="num.label" class="bg-dialog-snow rounded-card shadow-subtle border border-dialog-ash/20 p-8 text-center">
            <p class="font-display font-light text-[40px] text-dialog-carbon leading-none">
              <span class="counter" :data-target="num.value">{{ num.prefix }}0</span><span class="text-dialog-tangerine">{{ num.suffix }}</span>
            </p>
            <p class="mt-2.5 text-[12.5px] text-dialog-stone">{{ num.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="max-w-page mx-auto px-6 pb-24">
      <div class="reveal-up bg-dialog-carbon rounded-card p-12 md:p-16 text-center relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-dialog-tangerine/10"></div>
        <div class="relative">
          <h2 class="font-display font-light text-[34px] sm:text-heading-lg text-dialog-snow tracking-tightneg leading-[1.15]">Mari bertumbuh bersama</h2>
          <p class="mt-4 text-dialog-snow/60 max-w-md mx-auto">Gabung dengan komunitas UMKM yang sudah lebih pintar menjual.</p>
          <a href="/contact" class="mt-8 inline-flex items-center gap-2 px-8 py-3.5 rounded-pill bg-dialog-tangerine text-dialog-carbon text-[15px] font-semibold shadow-subtle-2 hover:bg-[#f7a065] hover:-translate-y-px transition-all duration-200">
            Hubungi Kami
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// ===== SEO =====
useSeoMeta({
  title: 'Tentang WaJadi — Membantu UMKM Jualan dengan AI',
  description: 'Kenali misi, nilai, dan kisah di balik WaJadi — platform AI bot untuk jualan online yang membantu ribuan UMKM Indonesia.',
  ogTitle: 'Tentang WaJadi',
  ogDescription: 'Misi WaJadi membantu UMKM jualan lebih pintar dengan AI.',
  ogType: 'website',
  ogUrl: 'https://wajadi.com/about',
})

const values = [
  { title: 'Kesederhanaan', desc: 'Teknologi canggih harus terasa simpel. Jika butuh manual setebal buku, kami gagal.', icon: 'M4 6h16M4 10h16M4 14h10M4 18h7' },
  { title: 'Pemberdayaan UMKM', desc: 'Setiap pemilik usaha kecil berhak atas alat jualan kelas enterprise tanpa harga enterprise.', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
  { title: 'Otomatisasi yang Manusiawi', desc: 'AI tidak menggantikan Anda — ia mengambil alih kerja berulang agar Anda fokus pada hal penting.', icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z' },
  { title: 'Transparansi', desc: 'Harga jelas, tanpa biaya tersembunyi. Data Anda milik Anda.', icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0zm-9 0a9 9 0 0118 0 9 9 0 01-18 0z' },
  { title: 'Inovasi Berkelanjutan', desc: 'Kami terus menyempurnakan produk berdasarkan kebutuhan nyata pemilik toko.', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' },
  { title: 'Dampak Nyata', desc: 'Kami mengukur kesuksesan dari meningkatnya penjualan dan makin mudahnya hidup pelanggan kami.', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
]

const numbers = [
  { value: 5000, suffix: '+', prefix: '', label: 'Toko Aktif' },
  { value: 120, suffix: 'K', prefix: '', label: 'Pesanan / Bulan' },
  { value: 98, suffix: '%', prefix: '', label: 'Kepuasan Pelanggan' },
  { value: 4.9, suffix: '/5', prefix: '', label: 'Rating' },
]

// ===== GSAP =====
gsap.registerPlugin(ScrollTrigger)
let ctx = null

onMounted(() => {
  ctx = gsap.context(() => {
    gsap.from('.hero-reveal', { y: 24, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out' })
    gsap.utils.toArray('.reveal-up').forEach((el) => {
      gsap.from(el, {
        y: 30, opacity: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      })
    })
    gsap.utils.toArray('.value-card').forEach((el, i) => {
      gsap.from(el, {
        y: 24, opacity: 0, duration: 0.6, ease: 'power3.out', delay: (i % 3) * 0.08,
        scrollTrigger: { trigger: el, start: 'top 94%', once: true },
      })
    })
    gsap.utils.toArray('.counter').forEach((el) => {
      const target = Number(el.dataset.target)
      const obj = { val: 0 }
      gsap.to(obj, {
        val: target, duration: 2, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        onUpdate: () => { el.textContent = obj.val.toLocaleString('id-ID', { maximumFractionDigits: 1 }) },
      })
    })
  })
  ScrollTrigger.refresh()
})

onUnmounted(() => {
  if (ctx) ctx.revert()
})
</script>
