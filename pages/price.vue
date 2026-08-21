<template>
  <div class="price-page">
    <!-- Hero -->
    <section class="relative pt-28 pb-12 px-6 overflow-hidden">
      <div class="absolute -top-20 right-0 w-96 h-96 rounded-full bg-pastel-sky/40 blur-3xl parallax-slow"></div>
      <div class="absolute top-40 -left-24 w-80 h-80 rounded-full bg-pastel-mint/30 blur-3xl parallax-fast"></div>
      <div class="max-w-4xl mx-auto text-center relative">
        <p class="font-body text-[11px] font-semibold text-portrait-slate uppercase tracking-[0.16em] hero-reveal">Harga Transparan</p>
        <h1 class="mt-3 font-display text-5xl md:text-6xl font-bold tracking-[-0.04em] text-portrait-ink leading-tight hero-reveal">
          Pilih Paket yang <span class="italic text-transparent bg-clip-text bg-gradient-to-r from-rainbow-blue via-rainbow-magenta to-rainbow-red">Tepat</span>
        </h1>
        <p class="mt-5 text-lg text-portrait-iron max-w-xl mx-auto hero-reveal">Semua paket termasuk masa uji coba 14 hari gratis. Tanpa kartu kredit, batalkan kapan saja.</p>

        <!-- Billing toggle -->
        <div class="mt-8 inline-flex items-center gap-2 bg-white border border-portrait-mist/70 rounded-pill p-1.5 shadow-sm hero-reveal">
          <button @click="billing = 'monthly'" class="px-5 py-2 rounded-pill text-sm font-semibold transition-all duration-200" :class="billing === 'monthly' ? 'bg-portrait-ink text-white shadow-sm' : 'text-portrait-slate hover:text-portrait-ink'">Bulanan</button>
          <button @click="billing = 'yearly'" class="px-5 py-2 rounded-pill text-sm font-semibold transition-all duration-200" :class="billing === 'yearly' ? 'bg-portrait-ink text-white shadow-sm' : 'text-portrait-slate hover:text-portrait-ink'">
            Tahunan
            <span class="ml-1.5 inline-flex items-center px-2 py-0.5 text-[10px] font-bold rounded-full bg-pastel-mint text-green-700">-20%</span>
          </button>
        </div>
      </div>
    </section>

    <!-- Pricing cards -->
    <section class="max-w-6xl mx-auto px-6 pb-20">
      <div class="grid md:grid-cols-3 gap-6 items-stretch">
        <div v-for="(plan, i) in plans" :key="plan.name"
          class="plan-card relative bg-white rounded-card p-8 border border-portrait-mist/60 shadow-[0_1px_2px_rgba(0,0,0,0.02),0_4px_16px_rgba(0,0,0,0.05)] flex flex-col"
          :class="plan.popular ? 'border-transparent shadow-[0_16px_48px_rgba(8,48,76,0.18)]' : ''">
          <!-- Popular badge -->
          <div v-if="plan.popular" class="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap">
            <span class="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold rounded-full text-white bg-gradient-to-r from-rainbow-blue via-rainbow-magenta to-rainbow-red shadow-lg">
              ⭐ PALING POPULER
            </span>
          </div>
          <!-- Gradient ring for popular -->
          <div v-if="plan.popular" class="absolute inset-0 rounded-card p-[2px] bg-gradient-to-br from-rainbow-blue via-rainbow-magenta to-rainbow-orange pointer-events-none -z-10"></div>
          <div v-if="plan.popular" class="absolute inset-[2px] rounded-card bg-white pointer-events-none -z-[5]"></div>

          <h3 class="font-display text-xl font-semibold text-portrait-ink">{{ plan.name }}</h3>
          <p class="mt-1.5 text-sm text-portrait-slate">{{ plan.tagline }}</p>

          <div class="mt-6 flex items-end gap-1">
            <span class="font-display text-5xl font-bold text-portrait-ink plan-price" :data-monthly="plan.monthly" :data-yearly="plan.yearly">Rp0</span>
            <span class="text-sm text-portrait-slate mb-2">/bulan</span>
          </div>
          <p class="mt-1 text-xs text-portrait-slate" v-if="plan.yearlyNote">* Harga khusus bayar tahunan</p>

          <a :href="plan.cta" class="mt-7 inline-flex items-center justify-center px-6 py-3.5 rounded-pill font-display font-semibold text-sm transition-all duration-300"
            :class="plan.popular
              ? 'bg-portrait-ink text-white hover:bg-portrait-teal shadow-[0_8px_20px_rgba(8,48,76,0.25)]'
              : 'bg-white text-portrait-ink border border-portrait-mist hover:border-portrait-teal/40'">
            {{ plan.ctaLabel }}
          </a>

          <div class="mt-7 pt-6 border-t border-portrait-mist/50">
            <p class="text-xs font-semibold text-portrait-slate uppercase tracking-wider mb-4">Fitur termasuk</p>
            <ul class="space-y-3">
              <li v-for="feat in plan.features" :key="feat" class="flex gap-2.5 items-start">
                <svg class="w-4 h-4 mt-0.5 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                <span class="text-sm text-portrait-body">{{ feat }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Comparison table -->
    <section class="max-w-5xl mx-auto px-6 pb-24">
      <div class="text-center reveal-up">
        <h2 class="font-display text-3xl md:text-4xl font-bold tracking-[-0.03em] text-portrait-ink">Bandingkan Fitur</h2>
      </div>
      <div class="mt-10 reveal-up bg-white rounded-card border border-portrait-mist/60 overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left">
            <thead class="border-b border-portrait-mist/80 bg-portrait-canvas/40">
              <tr>
                <th class="px-6 py-4 text-xs font-semibold text-portrait-slate uppercase tracking-wider">Fitur</th>
                <th class="px-6 py-4 text-center text-xs font-semibold text-portrait-slate uppercase tracking-wider">Starter</th>
                <th class="px-6 py-4 text-center text-xs font-semibold text-portrait-teal uppercase tracking-wider">Pro</th>
                <th class="px-6 py-4 text-center text-xs font-semibold text-portrait-slate uppercase tracking-wider">Business</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-portrait-mist/50">
              <tr v-for="row in comparison" :key="row.label" class="hover:bg-pastel-sky/10 transition-colors">
                <td class="px-6 py-4 text-sm font-medium text-portrait-ink">{{ row.label }}</td>
                <td class="px-6 py-4 text-center"><CheckIcon v-if="row.starter" /><span v-else class="text-portrait-fog">—</span></td>
                <td class="px-6 py-4 text-center"><CheckIcon v-if="row.pro" /><span v-else class="text-portrait-fog">—</span></td>
                <td class="px-6 py-4 text-center"><CheckIcon v-if="row.business" /><span v-else class="text-portrait-fog">—</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="max-w-3xl mx-auto px-6 pb-24">
      <div class="text-center reveal-up">
        <h2 class="font-display text-3xl font-bold tracking-[-0.03em] text-portrait-ink">Masih Ragu?</h2>
      </div>
      <div class="mt-10 space-y-4">
        <div v-for="(faq, i) in faqs" :key="i" class="faq-item reveal-up bg-white rounded-card border border-portrait-mist/60 overflow-hidden">
          <button class="w-full flex items-center justify-between gap-4 px-6 py-5 text-left" @click="toggleFaq(i)">
            <span class="font-display font-semibold text-portrait-ink">{{ faq.q }}</span>
            <span class="shrink-0 w-8 h-8 rounded-full bg-pastel-sky/50 flex items-center justify-center transition-transform duration-300" :class="openFaq === i ? 'rotate-45' : ''">
              <svg class="w-4 h-4 text-portrait-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
            </span>
          </button>
          <div class="overflow-hidden transition-all duration-300" :style="openFaq === i ? 'max-height: 400px' : 'max-height: 0'">
            <p class="px-6 pb-5 text-sm text-portrait-iron leading-relaxed">{{ faq.a }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted, h } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// ===== SEO =====
useSeoMeta({
  title: 'Harga WaJadi — Paket AI Bot Jualan Online',
  description: 'Lihat paket harga WaJadi: Starter gratis, Pro, dan Business. Semua paket termasuk uji coba 14 hari tanpa kartu kredit.',
  ogTitle: 'Harga WaJadi — Paket AI Bot Jualan Online',
  ogDescription: 'Starter gratis, Pro, dan Business. Uji coba 14 hari tanpa kartu kredit.',
  ogType: 'website',
  ogUrl: 'https://wajadi.com/price',
})

// Check icon component
const CheckIcon = {
  render() { return h('svg', { class: 'w-5 h-5 mx-auto text-green-500', fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M5 13l4 4L19 7' })]) },
}

// ===== Data =====
const billing = ref('monthly')

const plans = [
  {
    name: 'Starter', tagline: 'Cocok untuk mencoba & toko kecil',
    monthly: 0, yearly: 0, yearlyNote: '',
    cta: '/contact', ctaLabel: 'Mulai Gratis',
    popular: false,
    features: ['1 bot / 1 channel', 'Hingga 50 produk', '500 chat / bulan', 'Checkout QRIS & transfer', 'Dukungan email'],
  },
  {
    name: 'Pro', tagline: 'Untuk UMKM yang serius jualan',
    monthly: 199000, yearly: 159000, yearlyNote: '* Hemat 20% bayar tahunan',
    cta: '/contact', ctaLabel: 'Coba 14 Hari Gratis',
    popular: true,
    features: ['3 bot / semua channel', 'Produk tanpa batas', 'Chat tanpa batas', 'Pembayaran otomatis penuh', 'Katalog digital + link', 'Analitik real-time', 'Dukungan prioritas'],
  },
  {
    name: 'Business', tagline: 'Untuk toko & brand yang berkembang',
    monthly: 499000, yearly: 399000, yearlyNote: '* Hemat 20% bayar tahunan',
    cta: '/contact', ctaLabel: 'Hubungi Sales',
    popular: false,
    features: ['Bot & channel tanpa batas', 'Multi-admin / tim', 'API & webhook', 'Kustom branding', 'Onboarding khusus', 'Manajer akun', 'SLA 99.9%'],
  },
]

const comparison = [
  { label: 'AI Sales Bot', starter: true, pro: true, business: true },
  { label: 'Chat-Based Shopping', starter: true, pro: true, business: true },
  { label: 'Katalog Digital', starter: true, pro: true, business: true },
  { label: 'Pembayaran QRIS & Transfer', starter: true, pro: true, business: true },
  { label: 'Produk tanpa batas', starter: false, pro: true, business: true },
  { label: 'Semua channel (WA, TG, IG)', starter: false, pro: true, business: true },
  { label: 'Analitik real-time', starter: false, pro: true, business: true },
  { label: 'API & Webhook', starter: false, pro: false, business: true },
  { label: 'Multi-admin', starter: false, pro: false, business: true },
  { label: 'Kustom Branding', starter: false, pro: false, business: true },
  { label: 'SLA 99.9% & Manajer Akun', starter: false, pro: false, business: true },
]

const faqs = [
  { q: 'Apakah paket Starter benar-benar gratis?', a: 'Ya, 100% gratis selamanya untuk 1 bot, 50 produk, dan 500 chat per bulan. Tanpa kartu kredit saat mendaftar.' },
  { q: 'Bagaimana cara kerja masa uji coba 14 hari?', a: 'Daftar paket Pro, nikmati semua fitur penuh selama 14 hari. Tidak ditagih sampai masa uji berakhir.' },
  { q: 'Apakah ada biaya transaksi tambahan?', a: 'Tidak ada biaya tersembunyi dari WaJadi untuk transaksi. Anda hanya membayar biaya bagian penyedia pembayaran (QRIS/transfer) yang sudah umum.' },
  { q: 'Bisa upgrade atau downgrade kapan saja?', a: 'Bisa. Perubahan paket berlaku di awal periode berikutnya dan selisih biaya dihitung proporsional.' },
]

const openFaq = ref(null)
function toggleFaq(i) {
  openFaq.value = openFaq.value === i ? null : i
}

// ===== GSAP =====
gsap.registerPlugin(ScrollTrigger)
let ctx = null

onMounted(() => {
  // Animate price numbers
  const applyBilling = () => {
    gsap.utils.toArray('.plan-price').forEach((el) => {
      const target = Number(el.dataset[billing.value])
      const obj = { val: Number(el.textContent.replace(/\D/g, '')) || 0 }
      gsap.to(obj, {
        val: target, duration: 0.6, ease: 'power2.out',
        onUpdate: () => { el.textContent = 'Rp' + Math.round(obj.val).toLocaleString('id-ID') },
      })
    })
  }
  window.__applyBilling = applyBilling
  applyBilling()

  ctx = gsap.context(() => {
    gsap.from('.hero-reveal', { y: 30, opacity: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out' })

    gsap.utils.toArray('.plan-card').forEach((el, i) => {
      gsap.from(el, {
        y: 50, opacity: 0, duration: 0.8, delay: i * 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      })
    })

    gsap.utils.toArray('.reveal-up').forEach((el) => {
      gsap.from(el, {
        y: 35, opacity: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      })
    })

    gsap.utils.toArray('.faq-item').forEach((el, i) => {
      gsap.from(el, {
        y: 20, opacity: 0, duration: 0.5, delay: (i % 3) * 0.08,
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      })
    })

    gsap.to('.parallax-slow', {
      yPercent: 20, ease: 'none', scrollTrigger: { trigger: '.price-page', start: 'top top', end: 'bottom top', scrub: 1.5 },
    })
    gsap.to('.parallax-fast', {
      yPercent: -16, ease: 'none', scrollTrigger: { trigger: '.price-page', start: 'top top', end: 'bottom top', scrub: 1.5 },
    })
  })

  ScrollTrigger.refresh()
})

// Reactive bill toggle -> update prices
watch(billing, () => {
  if (window.__applyBilling) window.__applyBilling()
})

onUnmounted(() => {
  if (ctx) ctx.revert()
  delete window.__applyBilling
})
</script>