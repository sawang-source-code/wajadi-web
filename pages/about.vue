<template>
  <div class="about-page">
    <!-- Hero -->
    <section class="relative pt-28 pb-14 px-6">
      <div class="absolute -top-20 right-10 w-96 h-96 rounded-full bg-pastel-peach/30 blur-3xl parallax-slow"></div>
      <div class="absolute top-60 -left-24 w-80 h-80 rounded-full bg-pastel-sky/30 blur-3xl parallax-fast"></div>
      <div class="max-w-4xl mx-auto text-center relative">
        <p class="font-body text-[11px] font-semibold text-portrait-slate uppercase tracking-[0.16em] hero-reveal">Tentang Kami</p>
        <h1 class="mt-3 font-display text-5xl md:text-6xl font-bold tracking-[-0.04em] text-portrait-ink leading-tight hero-reveal">
          Kami Membantu UMKM <span class="italic text-transparent bg-clip-text bg-gradient-to-r from-rainbow-blue via-rainbow-magenta to-rainbow-red">Jualan Lebih Pintar</span>
        </h1>
        <p class="mt-5 text-lg text-portrait-iron max-w-2xl mx-auto hero-reveal">WaJadi lahir dari satu keyakinan sederhana: teknologi canggih tidak seharusnya menjadi penghalang bagi pemilik usaha kecil untuk berkembang.</p>
      </div>
    </section>

    <!-- Mission -->
    <section class="max-w-4xl mx-auto px-6 pb-20">
      <div class="reveal-up bg-white rounded-card p-10 md:p-12 border border-portrait-mist/60 shadow-[0_4px_24px_rgba(8,48,76,0.08)] relative overflow-hidden">
        <div class="absolute top-6 right-6 w-40 h-40 rounded-full bg-pastel-mint/25"></div>
        <h2 class="font-display text-2xl font-bold text-portrait-ink relative">Misi Kami</h2>
        <p class="mt-4 text-lg text-portrait-body leading-relaxed relative">
          Setiap pemilik UMKM di Indonesia berhak memanfaatkan <strong class="text-portrait-ink">kecerdasan buatan</strong> untuk menjual lebih banyak, melayani lebih baik, dan kerja lebih sedikit. Kami menghadirkan chat-based commerce yang canggih namun <strong class="text-portrait-ink">sangat mudah dipakai</strong> — tanpa coding, tanpa biaya besar, tanpa ribet.
        </p>
      </div>
    </section>

    <!-- Values -->
    <section class="max-w-5xl mx-auto px-6 pb-20">
      <div class="text-center reveal-up">
        <p class="font-body text-[11px] font-semibold text-portrait-slate uppercase tracking-[0.16em]">Nilai Kami</p>
        <h2 class="mt-3 font-display text-3xl md:text-4xl font-bold tracking-[-0.03em] text-portrait-ink">Yang Kami Percaya</h2>
      </div>
      <div class="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="(v, i) in values" :key="v.title" class="value-card reveal-up bg-white rounded-card p-8 border border-portrait-mist/60 shadow-[0_1px_2px_rgba(0,0,0,0.02),0_3px_6px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(8,48,76,0.08)] transition-all duration-300" :style="{ transitionDelay: (i % 3) * 70 + 'ms' }">
          <div class="w-12 h-12 rounded-2xl flex items-center justify-center mb-4" :class="v.bg">
            <svg class="w-6 h-6 text-portrait-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" :d="v.icon"/></svg>
          </div>
          <h3 class="font-display text-lg font-semibold text-portrait-ink">{{ v.title }}</h3>
          <p class="mt-2 text-sm text-portrait-iron leading-relaxed">{{ v.desc }}</p>
        </div>
      </div>
    </section>

    <!-- Story / Numbers -->
    <section class="max-w-5xl mx-auto px-6 pb-20">
      <div class="grid md:grid-cols-2 gap-8 items-center">
        <div class="reveal-up">
          <p class="font-body text-[11px] font-semibold text-portrait-slate uppercase tracking-[0.16em]">Kisah Kami</p>
          <h2 class="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-portrait-ink">Dari Sebuah Percakapan</h2>
          <p class="mt-4 text-lg text-portrait-body leading-relaxed">
            WaJadi dimulai dari pengalaman kami sendiri: sulitnya melayani ratusan chat pelanggan, mengelola katalog di banyak platform, dan memverifikasi transfer satu per satu. Kami membangun solusi yang kami harapkan ada sejak dulu — dan ternyata ribuan UMKM butuh hal yang sama.
          </p>
          <p class="mt-4 text-lg text-portrait-body leading-relaxed">
            Kini WaJadi telah membantu <strong class="text-portrait-ink">ratusan toko</strong> melayani pelanggan lebih cepat, menjual lebih banyak, dan menikmati waktu luang yang dulu hilang.
          </p>
        </div>
        <div class="reveal-up grid grid-cols-2 gap-6">
          <div v-for="(num, i) in numbers" :key="num.label" class="bg-white rounded-card p-8 text-center border border-portrait-mist/60 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
            <p class="font-display text-4xl font-bold text-portrait-ink">
              <span class="counter" :data-target="num.value">{{ num.prefix }}0</span><span class="text-portrait-teal">{{ num.suffix }}</span>
            </p>
            <p class="mt-2 text-sm text-portrait-slate">{{ num.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="max-w-4xl mx-auto px-6 pb-24">
      <div class="reveal-up text-center bg-gradient-to-br from-portrait-ink to-portrait-teal rounded-card overflow-hidden p-12 shadow-[0_24px_60px_rgba(8,48,76,0.35)] relative">
        <div class="absolute -top-16 -left-16 w-56 h-56 rounded-full bg-white/5"></div>
        <div class="relative">
          <h2 class="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">Mari Bertumbuh Bersama</h2>
          <p class="mt-4 text-white/70 max-w-md mx-auto">Gabung dengan komunitas UMKM yang sudah lebih pintar menjual.</p>
          <a href="/contact" class="mt-8 inline-flex items-center gap-2 px-8 py-4 font-display font-semibold text-portrait-ink bg-white rounded-pill hover:bg-portrait-canvas transition-all duration-300 shadow-lg hover:-translate-y-0.5">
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

// ===== Data =====
const values = [
  { title: 'Kesederhanaan', desc: 'Teknologi canggih harus terasa simpel. Jika butuh manual setebal buku, kami gagal.', icon: 'M4 6h16M4 10h16M4 14h10M4 18h7', bg: 'bg-pastel-sky/60' },
  { title: 'Pemberdayaan UMKM', desc: 'Setiap pemilik usaha kecil berhak atas alat jualan kelas enterprise tanpa harga enterprise.', icon: 'M13 10V3L4 14h7v7l9-11h-7z', bg: 'bg-pastel-mint/60' },
  { title: 'Otomatisasi yang Manusiawi', desc: 'AI tidak menggantikan Anda — ia mengambil alih kerja berulang agar Anda fokus pada hal yang penting.', icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z', bg: 'bg-pastel-peach/60' },
  { title: 'Transparansi', desc: 'Harga jelas, tanpa biaya tersembunyi. Data Anda milik Anda.', icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0zm-9 0a9 9 0 0118 0 9 9 0 01-18 0z', bg: 'bg-pastel-sky/60' },
  { title: 'Inovasi Berkelanjutan', desc: 'Kami terus menyempurnakan produk berdasarkan kebutuhan nyata pemilik toko.', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6', bg: 'bg-pastel-mint/60' },
  { title: 'Dampak Nyata', desc: 'Kami mengukur kesuksesan dari meningkatnya penjualan dan makin mudahnya hidup pelanggan kami.', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', bg: 'bg-pastel-peach/60' },
]

const numbers = [
  { value: 5000, suffix: '+', label: 'Toko Aktif', prefix: '' },
  { value: 120, suffix: 'K', label: 'Pesanan / Bulan', prefix: '' },
  { value: 98, suffix: '%', label: 'Kepuasan Pelanggan', prefix: '' },
  { value: 4.9, suffix: '/5', label: 'Rating', prefix: '' },
]

// ===== GSAP =====
gsap.registerPlugin(ScrollTrigger)
let ctx = null

onMounted(() => {
  ctx = gsap.context(() => {
    gsap.from('.hero-reveal', { y: 30, opacity: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out' })

    gsap.utils.toArray('.reveal-up').forEach((el) => {
      gsap.from(el, {
        y: 40, opacity: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      })
    })

    gsap.utils.toArray('.value-card').forEach((el, i) => {
      gsap.from(el, {
        y: 40, opacity: 0, duration: 0.7, ease: 'power3.out', delay: (i % 3) * 0.1,
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      })
    })

    // Counter
    gsap.utils.toArray('.counter').forEach((el) => {
      const target = Number(el.dataset.target)
      const obj = { val: 0 }
      gsap.to(obj, {
        val: target, duration: 2, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        onUpdate: () => { el.textContent = obj.val.toLocaleString('id-ID', { maximumFractionDigits: 1 }) },
      })
    })

    gsap.to('.parallax-slow', { yPercent: 16, ease: 'none', scrollTrigger: { trigger: '.about-page', start: 'top top', end: 'bottom top', scrub: 1.5 } })
    gsap.to('.parallax-fast', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.about-page', start: 'top top', end: 'bottom top', scrub: 1.5 } })
  })
  ScrollTrigger.refresh()
})

onUnmounted(() => {
  if (ctx) ctx.revert()
})
</script>