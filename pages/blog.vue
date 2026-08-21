<template>
  <div class="blog-page overflow-x-clip">
    <!-- Hero -->
    <section class="relative pt-20 pb-12 px-6">
      <div class="max-w-page mx-auto text-center relative">
        <p class="hero-reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-badge bg-dialog-snow border border-dialog-ash/25 text-dialog-graphite text-[13px] font-medium">
          <span class="w-1.5 h-1.5 rounded-full bg-dialog-tangerine"></span>
          Blog & Insights
        </p>
        <h1 class="hero-reveal mt-5 font-display font-light text-[42px] sm:text-heading-lg text-dialog-carbon tracking-tightneg leading-[1.15]">
          Wawasan untuk <span class="italic">jualan online</span>
        </h1>
        <p class="hero-reveal mt-4 text-[16px] text-dialog-stone max-w-lg mx-auto">Tips, strategi, dan praktik terbaik untuk mengembangkan bisnis dengan AI & chat-based commerce.</p>
      </div>
    </section>

    <!-- Featured post -->
    <section class="max-w-page mx-auto px-6 pb-12">
      <article class="reveal-up bg-dialog-snow rounded-card shadow-subtle border border-dialog-ash/20 overflow-hidden grid md:grid-cols-2">
        <div class="p-10 md:p-12 flex flex-col justify-center">
          <span class="inline-flex w-fit px-3.5 py-1.5 rounded-badge bg-dialog-tangerine/15 text-dialog-carbon text-[11.5px] font-semibold">🤖 FEATURED</span>
          <h2 class="mt-5 font-display font-light text-[28px] sm:text-heading text-dialog-carbon tracking-tightneg leading-[1.2]">
            Bagaimana AI Sales Bot Mengubah Cara UMKM Jualan
          </h2>
          <p class="mt-4 text-[15px] text-dialog-stone leading-relaxed">Pelanggan makin mengharapkan respons cepat. Pelajari bagaimana AI sales bot membantu UMKM melayani dan menutup penjualan 24/7.</p>
          <div class="mt-6 flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-dialog-carbon text-dialog-snow text-[13px] font-semibold flex items-center justify-center">W</div>
            <div>
              <p class="text-[13.5px] font-medium text-dialog-carbon">Tim WaJadi</p>
              <p class="text-[12px] text-dialog-stone">20 Agu 2026 · 6 menit</p>
            </div>
          </div>
          <a href="/blog" class="mt-6 inline-flex items-center gap-2 text-[14px] font-semibold text-dialog-carbon hover:text-dialog-dusty-rose transition-colors w-fit">
            Baca artikel
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
          </a>
        </div>
        <div class="bg-dialog-fog p-8 flex items-center justify-center min-h-[280px]">
          <div class="w-full max-w-xs">
            <div class="h-40 rounded-card bg-gradient-to-br from-dialog-peach-whisper/60 to-dialog-fog border border-dialog-ash/20 flex items-center justify-center">
              <div class="w-16 h-16 rounded-2xl bg-dialog-snow border border-dialog-ash/25 flex items-center justify-center shadow-subtle">
                <svg class="w-8 h-8 text-dialog-carbon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
              </div>
            </div>
            <div class="mt-5 space-y-2.5">
              <p class="text-[11px] font-semibold uppercase tracking-wider text-dialog-graphite">Ringkasan</p>
              <ul class="space-y-2">
                <li v-for="tip in featuredTips" :key="tip" class="flex items-start gap-2 text-[12.5px] text-dialog-midnight">
                  <svg class="w-3.5 h-3.5 text-dialog-tangerine mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
                  {{ tip }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </article>
    </section>

    <!-- Category filter -->
    <section class="max-w-page mx-auto px-6 pb-10">
      <div class="reveal-up flex flex-wrap items-center gap-2">
        <button
          v-for="cat in categories"
          :key="cat"
          class="px-4 py-2 rounded-badge text-[13px] font-medium transition-all duration-200"
          :class="activeCat === cat ? 'bg-dialog-carbon text-dialog-snow' : 'bg-dialog-snow border border-dialog-ash/25 text-dialog-stone hover:text-dialog-carbon hover:border-dialog-ash/50'"
          @click="activeCat = cat"
        >{{ cat }}</button>
      </div>
    </section>

    <!-- Posts grid -->
    <section class="max-w-page mx-auto px-6 pb-24">
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <article v-for="(post, i) in filteredPosts" :key="post.title" class="post-card reveal-up bg-dialog-snow rounded-card shadow-subtle border border-dialog-ash/20 p-7 hover:shadow-subtle-2 hover:-translate-y-0.5 transition-all duration-300" :style="{ transitionDelay: (i % 3) * 60 + 'ms' }">
          <div class="flex items-center justify-between text-[11.5px] text-dialog-pebble mb-5">
            <span class="text-[12px]">{{ post.date }}</span>
            <span class="inline-flex px-2.5 py-0.5 rounded-badge bg-dialog-fog text-dialog-graphite font-medium">{{ post.cat }}</span>
          </div>
          <div class="h-32 rounded-cardInner bg-gradient-to-br from-dialog-peach-whisper/50 to-dialog-fog border border-dialog-ash/15 flex items-center justify-center mb-5">
            <div class="w-12 h-12 rounded-xl bg-dialog-snow border border-dialog-ash/25 flex items-center justify-center shadow-subtle">
              <span class="text-xl leading-none">{{ post.emoji }}</span>
            </div>
          </div>
          <h3 class="font-display text-[19px] font-normal text-dialog-carbon leading-snug">{{ post.title }}</h3>
          <p class="mt-2.5 text-[13.5px] text-dialog-stone leading-relaxed">{{ post.excerpt }}</p>
          <div class="mt-5 flex items-center gap-2 text-[12px] text-dialog-pebble">
            <span class="w-6 h-6 rounded-full bg-dialog-carbon text-dialog-snow text-[10px] font-semibold flex items-center justify-center">W</span>
            {{ post.readTime }}
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// ===== SEO =====
useSeoMeta({
  title: 'Blog WaJadi — Wawasan Jualan Online & AI untuk UMKM',
  description: 'Tips, strategi, dan praktik terbaik jualan online dengan AI & chat-based commerce. Baca panduan lengkap untuk mengembangkan bisnis UMKM Anda.',
  ogTitle: 'Blog WaJadi — Wawasan Jualan Online',
  ogDescription: 'Tips & strategi jualan online dengan AI untuk UMKM Indonesia.',
  ogType: 'website',
  ogUrl: 'https://wajadi.com/blog',
})

const categories = ['Semua', 'AI', 'Tren', 'Panduan', 'Pembayaran', 'Tips', 'Strategi', 'Operasional']
const activeCat = ref('Semua')

const featuredTips = [
  'Respons cepat naikkan konversi 3x',
  'AI melayani pelanggan 24/7 tanpa capek',
  'Checkout otomatis hemat 95% waktu',
]

const posts = [
  { emoji: '💬', date: '18 Agu 2026', cat: 'Tren', title: 'Chat-Based Commerce: Tren Jualan 2026 yang Wajib Anda Ikuti', excerpt: 'Dari browsing ke chatting — begitulah cara belanja generasi sekarang. Simak kenapa belanja via chat jadi tren besar.', readTime: '5 menit' },
  { emoji: '🚀', date: '15 Agu 2026', cat: 'Panduan', title: 'Cara Mulai Jualan Online Tanpa Modal Besar di 2026', excerpt: 'Rahasia memulai bisnis online dengan modal kecil tapi tetap terlihat profesional — katalog digital, bot, dan checkout otomatis.', readTime: '8 menit' },
  { emoji: '💳', date: '12 Agu 2026', cat: 'Pembayaran', title: 'Pembayaran Otomatis: QRIS & Transfer yang Terverifikasi Sendiri', excerpt: 'Berhenti cek mutasi manual. Pelajari cara pembayaran otomatis memangkas waktu verifikasi hingga 95%.', readTime: '5 menit' },
  { emoji: '📚', date: '8 Agu 2026', cat: 'Tips', title: 'Katalog Digital vs Website Toko: Mana yang Lebih Efektif?', excerpt: 'Website butuh biaya dan maintenance. Katalog digital bisa dibagikan sekali di semua channel. Perbandingan lengkapnya di sini.', readTime: '6 menit' },
  { emoji: '📈', date: '5 Agu 2026', cat: 'Strategi', title: 'Strategi Meningkatkan Penjualan via WhatsApp Bot', excerpt: 'WhatsApp adalah channel terbesar di Indonesia. Simak strategi memaksimalkan konversi penjualan lewat bot WhatsApp.', readTime: '7 menit' },
  { emoji: '📦', date: '1 Agu 2026', cat: 'Operasional', title: 'Mengelola Stok Produk Secara Otomatis dengan AI', excerpt: 'Stok tidak pernah akurat? AI bot mengelola, mencatat, dan memperingatkan stok menipis secara real-time.', readTime: '5 menit' },
  { emoji: '⏰', date: '28 Jul 2026', cat: 'Tips', title: 'Kenapa Respon Customer 24/7 Itu Penting untuk Penjualan', excerpt: 'Pelanggan yang menunggu lama akan pindah ke kompetitor. Pelajari dampak respons otomatis pada retensi dan penjualan.', readTime: '4 menit' },
  { emoji: '🛠️', date: '25 Jul 2026', cat: 'Panduan', title: 'Bikin Toko Online Tanpa Coding: Mitos vs Fakta', excerpt: 'Banyak yang takut coding. Ternyata skenario tanpa coding itu nyata — dan hasilnya profesional.', readTime: '6 menit' },
]

const filteredPosts = computed(() =>
  activeCat.value === 'Semua' ? posts : posts.filter(p => p.cat === activeCat.value)
)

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
    gsap.utils.toArray('.post-card').forEach((el, i) => {
      gsap.from(el, {
        y: 24, opacity: 0, duration: 0.55, ease: 'power3.out', delay: (i % 3) * 0.06,
        scrollTrigger: { trigger: el, start: 'top 94%', once: true },
      })
    })
  })
  ScrollTrigger.refresh()
})

onUnmounted(() => {
  if (ctx) ctx.revert()
})
</script>
