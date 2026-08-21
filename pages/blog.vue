<template>
  <div class="blog-page">
    <!-- Hero -->
    <section class="relative pt-28 pb-14 px-6">
      <div class="absolute -top-20 left-0 w-96 h-96 rounded-full bg-pastel-mint/30 blur-3xl parallax-slow"></div>
      <div class="max-w-4xl mx-auto text-center relative">
        <p class="font-body text-[11px] font-semibold text-portrait-slate uppercase tracking-[0.16em] hero-reveal">Blog & Insights</p>
        <h1 class="mt-3 font-display text-5xl md:text-6xl font-bold tracking-[-0.04em] text-portrait-ink leading-tight hero-reveal">
          Wawasan untuk <span class="italic text-transparent bg-clip-text bg-gradient-to-r from-rainbow-blue via-rainbow-magenta to-rainbow-orange">Jualan Online</span>
        </h1>
        <p class="mt-5 text-lg text-portrait-iron max-w-xl mx-auto hero-reveal">Tips, strategi, dan praktik terbaik untuk mengembangkan bisnis dengan AI & chat-based commerce.</p>
      </div>
    </section>

    <!-- Featured post -->
    <section class="max-w-5xl mx-auto px-6 pb-16">
      <article v-if="featured" class="reveal-up group cursor-pointer bg-white rounded-card border border-portrait-mist/60 overflow-hidden shadow-[0_4px_20px_rgba(8,48,76,0.08)] hover:shadow-[0_12px_40px_rgba(8,48,76,0.14)] transition-all duration-300" @click="goPost(featured.slug)">
        <div class="grid md:grid-cols-2">
          <div class="h-56 md:h-auto flex items-center justify-center" :class="featured.bg">
            <span class="text-6xl">{{ featured.emoji }}</span>
          </div>
          <div class="p-8 flex flex-col justify-center">
            <span class="inline-flex items-center px-3 py-1 text-xs font-bold rounded-full bg-gradient-to-r from-rainbow-blue to-rainbow-magenta text-white w-fit">FEATURED</span>
            <h2 class="mt-4 font-display text-2xl font-bold text-portrait-ink group-hover:text-portrait-teal transition-colors leading-snug">{{ featured.title }}</h2>
            <p class="mt-3 text-sm text-portrait-iron leading-relaxed">{{ featured.excerpt }}</p>
            <div class="mt-5 flex items-center gap-3">
              <div class="w-9 h-9 rounded-full bg-portrait-ink flex items-center justify-center text-white font-bold text-xs">W</div>
              <div>
                <p class="text-xs font-semibold text-portrait-ink">{{ featured.author }}</p>
                <p class="text-[11px] text-portrait-slate">{{ featured.date }} · {{ featured.readTime }}</p>
              </div>
              <span class="ml-auto text-xs font-semibold text-portrait-teal">Baca →</span>
            </div>
          </div>
        </div>
      </article>
    </section>

    <!-- Category filter -->
    <section class="max-w-5xl mx-auto px-6 pb-8">
      <div class="flex flex-wrap gap-2.5">
        <button v-for="cat in categories" :key="cat"
          @click="activeCat = cat"
          class="px-4 py-2 rounded-pill text-sm font-medium transition-all duration-200"
          :class="activeCat === cat ? 'bg-portrait-ink text-white shadow-sm' : 'bg-white border border-portrait-mist/70 text-portrait-slate hover:text-portrait-ink'">
          {{ cat }}
        </button>
      </div>
    </section>

    <!-- Posts grid -->
    <section class="max-w-5xl mx-auto px-6 pb-24">
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <article v-for="(post, i) in filteredPosts" :key="post.slug"
          class="post-card group cursor-pointer bg-white rounded-card border border-portrait-mist/60 shadow-[0_1px_2px_rgba(0,0,0,0.02),0_3px_6px_rgba(0,0,0,0.03)] overflow-hidden hover:shadow-[0_8px_32px_rgba(8,48,76,0.1)] hover:-translate-y-1.5 transition-all duration-300"
          :style="{ transitionDelay: (i % 3) * 60 + 'ms' }"
          @click="goPost(post.slug)">
          <div class="h-44 flex items-center justify-center" :class="post.bg">
            <span class="text-5xl">{{ post.emoji }}</span>
          </div>
          <div class="p-6">
            <div class="flex items-center gap-3 mb-3">
              <span class="text-[11px] font-semibold text-portrait-slate uppercase tracking-wider">{{ post.date }}</span>
              <span class="w-1 h-1 rounded-full bg-portrait-fog"></span>
              <span class="text-[11px] font-semibold text-portrait-teal uppercase tracking-wider">{{ post.category }}</span>
            </div>
            <h3 class="font-display text-lg font-semibold text-portrait-ink group-hover:text-portrait-teal transition-colors leading-snug line-clamp-2">{{ post.title }}</h3>
            <p class="text-sm text-portrait-iron mt-2 leading-relaxed line-clamp-2">{{ post.excerpt }}</p>
            <div class="flex items-center gap-2 mt-4 pt-4 border-t border-portrait-mist/50">
              <div class="w-7 h-7 rounded-full bg-portrait-ink flex items-center justify-center text-white text-[10px] font-bold">W</div>
              <span class="text-xs text-portrait-slate">{{ post.readTime }}</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// ===== SEO =====
useSeoMeta({
  title: 'Blog & Wawasan WaJadi — Strategi Jualan Online dengan AI',
  description: 'Baca artikel, tips, dan strategi seputar jualan online, AI sales bot, chat-based commerce, dan pemasaran digital dari WaJadi.',
  ogTitle: 'Blog & Wawasan WaJadi',
  ogDescription: 'Strategi jualan online dengan AI & chat-based commerce.',
  ogType: 'website',
  ogUrl: 'https://wajadi.com/blog',
})

// ===== Data =====
const posts = [
  { slug: 'ai-sales-bot-ubah-cara-jualan', title: 'Bagaimana AI Sales Bot Mengubah Cara UMKM Jualan', excerpt: 'Pelanggan makin mengharapkan respons cepat. Pelajari bagaimana AI sales bot membantu UMKM melayani dan menutup penjualan 24/7.', date: '20 Agu 2026', category: 'AI', readTime: '6 menit', emoji: '🤖', bg: 'bg-pastel-sky/30', author: 'Tim WaJadi', featured: true },
  { slug: 'chat-based-commerce-tren-2026', title: 'Chat-Based Commerce: Tren Jualan 2026 yang Wajib Anda Ikuti', excerpt: 'Dari browsing ke chatting — begitulah cara belanja generasi sekarang. Simak kenapa belanja via chat jadi tren besar.', date: '18 Agu 2026', category: 'Tren', readTime: '5 menit', emoji: '💬', bg: 'bg-pastel-mint/30', author: 'Tim WaJadi', featured: false },
  { slug: 'cara-mulai-jualan-online-tanpa-modal-besar', title: 'Cara Mulai Jualan Online Tanpa Modal Besar di 2026', excerpt: 'Rahasia memulai bisnis online dengan modal kecil tapi tetap terlihat profesional — katalog digital, bot, dan checkout otomatis.', date: '15 Agu 2026', category: 'Panduan', readTime: '8 menit', emoji: '🚀', bg: 'bg-pastel-peach/30', author: 'Tim WaJadi', featured: false },
  { slug: 'pembayaran-otomatis-qris-untuk-toko-online', title: 'Pembayaran Otomatis: QRIS & Transfer yang Terverifikasi Sendiri', excerpt: 'Berhenti cek mutasi manual. Pelajari cara pembayaran otomatis memangkas waktu verifikasi hingga 95%.', date: '12 Agu 2026', category: 'Pembayaran', readTime: '5 menit', emoji: '💳', bg: 'bg-pastel-sky/40', author: 'Tim WaJadi', featured: false },
  { slug: 'katalog-digital-vs-website-toko', title: 'Katalog Digital vs Website Toko: Mana yang Lebih Efektif?', excerpt: 'Website butuh biaya dan maintenance. Katalog digital bisa dibagikan sekali di semua channel. Perbandingan lengkapnya di sini.', date: '8 Agu 2026', category: 'Tips', readTime: '6 menit', emoji: '📚', bg: 'bg-pastel-mint/40', author: 'Tim WaJadi', featured: false },
  { slug: 'strategi-wholesale-via-whatsapp', title: 'Strategi Meningkatkan Penjualan via WhatsApp Bot', excerpt: 'WhatsApp adalah channel terbesar di Indonesia. Simak strategi memaksimalkan konversi penjualan lewat bot WhatsApp.', date: '5 Agu 2026', category: 'Strategi', readTime: '7 menit', emoji: '📈', bg: 'bg-pastel-peach/40', author: 'Tim WaJadi', featured: false },
  { slug: 'mengelola-stok-produk-otomatis', title: 'Mengelola Stok Produk Secara Otomatis dengan AI', excerpt: 'Stok tidak pernah akurat? AI bot mengelola, mencatat, dan memperingatkan stok menipis secara real-time.', date: '1 Agu 2026', category: 'Operasional', readTime: '5 menit', emoji: '📦', bg: 'bg-pastel-sky/30', author: 'Tim WaJadi', featured: false },
  { slug: 'respon-customer-24-7', title: 'Kenapa Respon Customer 24/7 Itu Penting untuk Penjualan', excerpt: 'Pelanggan yang menunggu lama akan pindah ke kompetitor. Pelajari dampak respons otomatis pada retensi dan penjualan.', date: '28 Jul 2026', category: 'Tips', readTime: '4 menit', emoji: '⏰', bg: 'bg-pastel-mint/30', author: 'Tim WaJadi', featured: false },
  { slug: 'greenfield-ecommerce-nol-coding', title: 'Bikin Toko Online Tanpa Coding: Mitos vs Fakta', excerpt: 'Banyak yang takut coding. Ternyata skenario tanpa coding itu nyata — dan hasilnya profesional.', date: '25 Jul 2026', category: 'Panduan', readTime: '6 menit', emoji: '🛠️', bg: 'bg-pastel-peach/30', author: 'Tim WaJadi', featured: false },
]

const categories = ['Semua', ...new Set(posts.map(p => p.category))]
const activeCat = ref('Semua')

const filteredPosts = computed(() => {
  if (activeCat.value === 'Semua') return posts.filter(p => !p.featured)
  return posts.filter(p => p.category === activeCat.value && !p.featured)
})

const featured = computed(() => posts.find(p => p.featured))

function goPost(slug) {
  // blog detail pages not built yet — scroll to top as placeholder
  navigateTo('/blog')
}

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

    gsap.utils.toArray('.post-card').forEach((el, i) => {
      gsap.from(el, {
        y: 50, opacity: 0, duration: 0.7, ease: 'power3.out', delay: (i % 3) * 0.1,
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      })
    })

    gsap.to('.parallax-slow', {
      yPercent: 16, ease: 'none', scrollTrigger: { trigger: '.blog-page', start: 'top top', end: 'bottom top', scrub: 1.5 },
    })
  })
  ScrollTrigger.refresh()
})

onUnmounted(() => {
  if (ctx) ctx.revert()
})
</script>