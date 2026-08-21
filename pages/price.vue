<template>
  <div class="price-page overflow-x-clip">
    <!-- Hero -->
    <section class="relative pt-20 pb-12 px-6">
      <div class="max-w-page mx-auto text-center relative">
        <p class="hero-reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-badge bg-dialog-snow border border-dialog-ash/25 text-dialog-graphite text-[13px] font-medium">
          <span class="w-1.5 h-1.5 rounded-full bg-dialog-tangerine"></span>
          Harga Transparan
        </p>
        <h1 class="hero-reveal mt-5 font-display font-light text-[42px] sm:text-heading-lg text-dialog-carbon tracking-tightneg leading-[1.15]">
          Pilih paket yang <span class="italic">tepat</span>
        </h1>
        <p class="hero-reveal mt-4 text-[16px] text-dialog-stone max-w-lg mx-auto">Semua paket termasuk masa uji coba 14 hari gratis. Tanpa kartu kredit, batalkan kapan saja.</p>

        <!-- Billing toggle -->
        <div class="hero-reveal mt-8 inline-flex items-center gap-1 p-1.5 rounded-pill bg-dialog-snow border border-dialog-ash/25 shadow-subtle-2">
          <button
            class="px-5 py-2 rounded-pill text-[13.5px] font-medium transition-all duration-200"
            :class="billing === 'monthly' ? 'bg-dialog-carbon text-dialog-snow' : 'text-dialog-stone hover:text-dialog-carbon'"
            @click="billing = 'monthly'"
          >Bulanan</button>
          <button
            class="px-5 py-2 rounded-pill text-[13.5px] font-medium transition-all duration-200"
            :class="billing === 'yearly' ? 'bg-dialog-carbon text-dialog-snow' : 'text-dialog-stone hover:text-dialog-carbon'"
            @click="billing = 'yearly'"
          >Tahunan
            <span class="ml-1 text-[11px] font-semibold text-dialog-tangerine">−20%</span>
          </button>
        </div>
      </div>
    </section>

    <!-- Pricing cards -->
    <section class="max-w-page mx-auto px-6 pb-16">
      <div class="grid md:grid-cols-3 gap-5 items-stretch">
        <!-- Starter -->
        <div class="price-card hero-reveal bg-dialog-snow rounded-card border border-dialog-ash/20 shadow-subtle p-8 flex flex-col">
          <h3 class="font-display text-xl font-normal text-dialog-carbon">Starter</h3>
          <p class="mt-1.5 text-[13.5px] text-dialog-stone">Cocok untuk mencoba & toko kecil</p>
          <div class="mt-6 flex items-baseline gap-1.5">
            <span class="font-display font-light text-[44px] text-dialog-carbon leading-none">Rp0</span>
            <span class="text-[13px] text-dialog-stone">/bulan</span>
          </div>
          <a href="/contact" class="mt-6 w-full inline-flex items-center justify-center px-6 py-3 rounded-pill border-2 border-dialog-carbon/50 text-dialog-carbon text-[14px] font-semibold hover:bg-dialog-fog hover:border-dialog-carbon transition-colors duration-200">
            Mulai Gratis
          </a>
          <p class="mt-4 text-[11px] uppercase tracking-wider text-dialog-pebble font-medium">Fitur termasuk</p>
          <ul class="mt-3 space-y-2.5 flex-1">
            <li v-for="f in plans.starter" :key="f" class="flex items-start gap-2.5 text-[13.5px] text-dialog-midnight">
              <svg class="w-4 h-4 text-dialog-tangerine mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
              {{ f }}
            </li>
          </ul>
        </div>

        <!-- Pro (popular) -->
        <div class="price-card hero-reveal bg-dialog-carbon rounded-card p-8 flex flex-col relative shadow-subtle-2">
          <span class="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex px-4 py-1 rounded-badge bg-dialog-tangerine text-dialog-carbon text-[11.5px] font-semibold whitespace-nowrap">⭐ PALING POPULER</span>
          <h3 class="font-display text-xl font-normal text-dialog-snow">Pro</h3>
          <p class="mt-1.5 text-[13.5px] text-dialog-snow/60">Untuk UMKM yang serius jualan</p>
          <div class="mt-6 flex items-baseline gap-1.5">
            <span class="font-display font-light text-[44px] text-dialog-snow leading-none">Rp<span class="plan-price" :data-monthly="198967" :data-yearly="159000">{{ formatPrice(planValue('monthly', 198967)) }}</span></span>
            <span class="text-[13px] text-dialog-snow/50">/bulan</span>
          </div>
          <p v-if="billing === 'yearly'" class="mt-1.5 text-[11.5px] text-dialog-tangerine">* Harga khusus bayar tahunan</p>
          <a href="/contact" class="mt-6 w-full inline-flex items-center justify-center px-6 py-3 rounded-pill bg-dialog-tangerine text-dialog-carbon text-[14px] font-semibold shadow-subtle-2 hover:bg-[#f7a065] transition-all duration-200">
            Coba 14 Hari Gratis
          </a>
          <p class="mt-4 text-[11px] uppercase tracking-wider text-dialog-snow/40 font-medium">Fitur termasuk</p>
          <ul class="mt-3 space-y-2.5 flex-1">
            <li v-for="f in plans.pro" :key="f" class="flex items-start gap-2.5 text-[13.5px] text-dialog-snow/85">
              <svg class="w-4 h-4 text-dialog-tangerine mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
              {{ f }}
            </li>
          </ul>
        </div>

        <!-- Business -->
        <div class="price-card hero-reveal bg-dialog-snow rounded-card border border-dialog-ash/20 shadow-subtle p-8 flex flex-col">
          <h3 class="font-display text-xl font-normal text-dialog-carbon">Business</h3>
          <p class="mt-1.5 text-[13.5px] text-dialog-stone">Untuk toko & brand yang berkembang</p>
          <div class="mt-6 flex items-baseline gap-1.5">
            <span class="font-display font-light text-[44px] text-dialog-carbon leading-none">Rp<span class="plan-price" :data-monthly="498917" :data-yearly="399000">{{ formatPrice(planValue('monthly', 498917)) }}</span></span>
            <span class="text-[13px] text-dialog-stone">/bulan</span>
          </div>
          <p v-if="billing === 'yearly'" class="mt-1.5 text-[11.5px] text-dialog-dusty-rose">* Harga khusus bayar tahunan</p>
          <a href="/contact" class="mt-6 w-full inline-flex items-center justify-center px-6 py-3 rounded-pill border-2 border-dialog-carbon/50 text-dialog-carbon text-[14px] font-semibold hover:bg-dialog-fog hover:border-dialog-carbon transition-colors duration-200">
            Hubungi Sales
          </a>
          <p class="mt-4 text-[11px] uppercase tracking-wider text-dialog-pebble font-medium">Fitur termasuk</p>
          <ul class="mt-3 space-y-2.5 flex-1">
            <li v-for="f in plans.business" :key="f" class="flex items-start gap-2.5 text-[13.5px] text-dialog-midnight">
              <svg class="w-4 h-4 text-dialog-tangerine mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
              {{ f }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Comparison table -->
    <section class="max-w-4xl mx-auto px-6 pb-24">
      <div class="reveal-up bg-dialog-snow rounded-card border border-dialog-ash/20 shadow-subtle overflow-hidden">
        <div class="px-8 py-6 border-b border-dialog-ash/15">
          <h2 class="font-display text-heading-sm font-normal text-dialog-carbon">Bandingkan fitur</h2>
        </div>
        <table class="w-full text-[14px]">
          <thead>
            <tr class="border-b border-dialog-ash/15 text-left">
              <th class="px-8 py-4 font-medium text-dialog-stone">Fitur</th>
              <th class="px-4 py-4 font-medium text-dialog-stone">Starter</th>
              <th class="px-4 py-4 font-medium text-dialog-carbon">Pro</th>
              <th class="px-8 py-4 font-medium text-dialog-stone">Business</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, i) in comparison" :key="row.name" class="border-b border-dialog-ash/10 last:border-0" :class="i % 2 ? 'bg-dialog-fog/50' : ''">
              <td class="px-8 py-3.5 text-dialog-midnight">{{ row.name }}</td>
              <td class="px-4 py-3.5">{{ cell(row.starter) }}</td>
              <td class="px-4 py-3.5">{{ cell(row.pro) }}</td>
              <td class="px-8 py-3.5">{{ cell(row.business) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- FAQ -->
    <section class="max-w-3xl mx-auto px-6 pb-24">
      <div class="text-center reveal-up">
        <span class="inline-flex px-3.5 py-1.5 rounded-badge bg-dialog-snow border border-dialog-ash/25 text-dialog-graphite text-[12px] font-medium">FAQ</span>
        <h2 class="mt-4 font-display font-light text-[34px] sm:text-heading-lg text-dialog-carbon tracking-tightneg leading-[1.15]">Masih ragu?</h2>
      </div>
      <div class="mt-10 space-y-3">
        <div v-for="(faq, i) in faqs" :key="faq.q" class="reveal-up bg-dialog-snow rounded-card border border-dialog-ash/20 overflow-hidden">
          <button class="w-full flex items-center justify-between gap-4 px-6 py-5 text-left" @click="toggleFaq(i)" :aria-expanded="openFaq === i">
            <span class="font-medium text-[15px] text-dialog-carbon">{{ faq.q }}</span>
            <svg class="w-4 h-4 text-dialog-stone shrink-0 transition-transform duration-300" :class="openFaq === i ? 'rotate-45' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
          </button>
          <div class="overflow-hidden transition-all duration-300 ease-in-out" :style="openFaq === i ? 'max-height: 400px' : 'max-height: 0px'">
            <p class="px-6 pb-5 text-[14.5px] text-dialog-stone leading-relaxed">{{ faq.a }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// ===== SEO =====
useSeoMeta({
  title: 'Harga WaJadi — Mulai Gratis, Tanpa Kartu Kredit',
  description: 'Lihat paket harga WaJadi: Starter gratis selamanya, Pro Rp159.000/bulan (tahunan), dan Business untuk toko berkembang. Uji coba 14 hari tanpa kartu kredit.',
  ogTitle: 'Harga WaJadi — Mulai Gratis',
  ogDescription: 'Starter gratis, Pro Rp159.000, Business untuk brand berkembang. 14 hari uji coba tanpa kartu kredit.',
  ogType: 'website',
  ogUrl: 'https://wajadi.com/price',
})

const billing = ref('monthly')
const openFaq = ref(0)

const plans = {
  starter: ['1 bot / 1 channel', 'Hingga 50 produk', '500 chat / bulan', 'Checkout QRIS & transfer', 'Dukungan email'],
  pro: ['3 bot / semua channel', 'Produk tanpa batas', 'Chat tanpa batas', 'Pembayaran otomatis penuh', 'Katalog digital + link', 'Analitik real-time', 'Dukungan prioritas'],
  business: ['Bot & channel tanpa batas', 'Multi-admin / tim', 'API & webhook', 'Kustom branding', 'Onboarding khusus', 'Manajer akun', 'SLA 99.9%'],
}

const comparison = [
  { name: 'AI Sales Bot', starter: true, pro: true, business: true },
  { name: 'Chat-Based Shopping', starter: true, pro: true, business: true },
  { name: 'Katalog Digital', starter: true, pro: true, business: true },
  { name: 'Pembayaran QRIS & Transfer', starter: true, pro: true, business: true },
  { name: 'Produk tanpa batas', starter: false, pro: true, business: true },
  { name: 'Semua channel (WA, TG, IG)', starter: false, pro: true, business: true },
  { name: 'Analitik real-time', starter: false, pro: true, business: true },
  { name: 'API & Webhook', starter: false, pro: false, business: true },
  { name: 'Multi-admin', starter: false, pro: false, business: true },
  { name: 'Kustom Branding', starter: false, pro: false, business: true },
  { name: 'SLA 99.9% & Manajer Akun', starter: false, pro: false, business: true },
]

const faqs = [
  { q: 'Apakah paket Starter benar-benar gratis?', a: 'Ya, 100% gratis selamanya untuk 1 bot, 50 produk, dan 500 chat per bulan. Tanpa kartu kredit saat mendaftar.' },
  { q: 'Bagaimana cara kerja masa uji coba 14 hari?', a: 'Daftar paket Pro, nikmati semua fitur penuh selama 14 hari. Tidak ditagih sampai masa uji berakhir.' },
  { q: 'Apakah ada biaya transaksi tambahan?', a: 'Tidak ada biaya tersembunyi dari WaJadi untuk transaksi. Anda hanya membayar biaya bagian penyedia pembayaran (QRIS/transfer) yang sudah umum.' },
  { q: 'Bisa upgrade atau downgrade kapan saja?', a: 'Bisa. Perubahan paket berlaku di awal periode berikutnya dan selisih biaya dihitung proporsional.' },
]

function planValue(which, monthly) {
  return billing.value === 'yearly' ? Math.round(monthly * 0.8) : monthly
}

function formatPrice(n) {
  return n.toLocaleString('id-ID')
}

function cell(v) {
  return v ? '✓' : '—'
}

function toggleFaq(i) {
  openFaq.value = openFaq.value === i ? -1 : i
}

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
  })
  ScrollTrigger.refresh()
})

onUnmounted(() => {
  if (ctx) ctx.revert()
})
</script>
