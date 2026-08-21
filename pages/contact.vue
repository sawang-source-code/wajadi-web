<template>
  <div class="contact-page">
    <!-- Hero -->
    <section class="relative pt-28 pb-14 px-6">
      <div class="absolute -top-16 right-20 w-80 h-80 rounded-full bg-pastel-mint/30 blur-3xl parallax-slow"></div>
      <div class="max-w-3xl mx-auto text-center relative">
        <p class="font-body text-[11px] font-semibold text-portrait-slate uppercase tracking-[0.16em] hero-reveal">Hubungi Kami</p>
        <h1 class="mt-3 font-display text-5xl md:text-6xl font-bold tracking-[-0.04em] text-portrait-ink leading-tight hero-reveal">
          Mari <span class="italic text-transparent bg-clip-text bg-gradient-to-r from-rainbow-blue via-rainbow-magenta to-rainbow-orange">Bicara</span>
        </h1>
        <p class="mt-5 text-lg text-portrait-iron max-w-xl mx-auto hero-reveal">Punya pertanyaan atau ingin demo? Tim kami siap membantu Anda mulai.</p>
      </div>
    </section>

    <!-- Contact cards -->
    <section class="max-w-4xl mx-auto px-6 pb-14">
      <div class="grid sm:grid-cols-3 gap-4">
        <a href="mailto:halo@wajadi.com" class="contact-card reveal-up group bg-white rounded-card p-6 border border-portrait-mist/60 shadow-[0_1px_2px_rgba(0,0,0,0.02)] text-center hover:-translate-y-1 hover:shadow-[0_4px_16px_rgba(8,48,76,0.1)] transition-all duration-300">
          <div class="w-12 h-12 mx-auto mb-3 rounded-xl bg-pastel-sky flex items-center justify-center group-hover:scale-110 transition-transform">
            <svg class="w-6 h-6 text-portrait-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
          </div>
          <h3 class="font-display text-sm font-semibold text-portrait-ink">Email</h3>
          <p class="text-xs text-portrait-slate mt-1">halo@wajadi.com</p>
        </a>

        <a href="https://wa.me/6281234567890" target="_blank" rel="noopener" class="contact-card reveal-up group bg-white rounded-card p-6 border border-portrait-mist/60 shadow-[0_1px_2px_rgba(0,0,0,0.02)] text-center hover:-translate-y-1 hover:shadow-[0_4px_16px_rgba(8,48,76,0.1)] transition-all duration-300">
          <div class="w-12 h-12 mx-auto mb-3 rounded-xl bg-pastel-mint flex items-center justify-center group-hover:scale-110 transition-transform">
            <svg class="w-6 h-6 text-portrait-teal" fill="currentColor" viewBox="0 0 24 24"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 004.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.83 14.12c-.25.7-1.45 1.33-2.02 1.42-.52.08-1.17.11-1.89-.12-.44-.14-1-.32-1.71-.63-3.02-1.3-4.99-4.35-5.14-4.55-.15-.2-1.23-1.63-1.23-3.11 0-1.48.78-2.21 1.05-2.51.28-.3.6-.38.8-.38.2 0 .4 0 .58.01.18.01.43-.07.68.52.25.6.85 2.07.93 2.22.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.18-.32.4-.45.53-.15.15-.31.31-.13.61.18.3.79 1.31 1.7 2.12 1.17 1.04 2.15 1.37 2.46 1.52.3.15.48.13.66-.08.18-.2.76-.88.96-1.19.2-.3.4-.25.68-.15.28.1 1.75.83 2.05.98.3.15.5.22.58.35.07.13.07.73-.18 1.43z"/></svg>
          </div>
          <h3 class="font-display text-sm font-semibold text-portrait-ink">WhatsApp</h3>
          <p class="text-xs text-portrait-slate mt-1">+62 812-3456-7890</p>
        </a>

        <a href="https://t.me/wajadi" target="_blank" rel="noopener" class="contact-card reveal-up group bg-white rounded-card p-6 border border-portrait-mist/60 shadow-[0_1px_2px_rgba(0,0,0,0.02)] text-center hover:-translate-y-1 hover:shadow-[0_4px_16px_rgba(8,48,76,0.1)] transition-all duration-300">
          <div class="w-12 h-12 mx-auto mb-3 rounded-xl bg-pastel-peach flex items-center justify-center group-hover:scale-110 transition-transform">
            <svg class="w-6 h-6 text-portrait-teal" fill="currentColor" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
          </div>
          <h3 class="font-display text-sm font-semibold text-portrait-ink">Telegram</h3>
          <p class="text-xs text-portrait-slate mt-1">@wajadi</p>
        </a>
      </div>
    </section>

    <!-- Contact form -->
    <section class="max-w-xl mx-auto px-6 pb-24">
      <div class="reveal-up bg-white rounded-card p-8 border border-portrait-mist/60 shadow-[0_1px_2px_rgba(0,0,0,0.02),0_4px_12px_rgba(0,0,0,0.04)]">
        <h2 class="font-display text-xl font-semibold text-portrait-ink mb-6">Kirim Pesan</h2>
        <form class="space-y-5" @submit.prevent="submitForm">
          <div>
            <label class="block text-xs font-semibold text-portrait-slate uppercase tracking-wider mb-2">Nama</label>
            <input v-model="form.name" type="text" required
              class="w-full px-4 py-3 bg-portrait-canvas border border-portrait-mist/80 rounded-[16px] text-sm text-portrait-ink placeholder:text-portrait-fog focus:outline-none focus:border-portrait-teal/50 focus:ring-2 focus:ring-portrait-teal/10 transition-all" placeholder="Nama Anda" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-portrait-slate uppercase tracking-wider mb-2">Email</label>
            <input v-model="form.email" type="email" required
              class="w-full px-4 py-3 bg-portrait-canvas border border-portrait-mist/80 rounded-[16px] text-sm text-portrait-ink placeholder:text-portrait-fog focus:outline-none focus:border-portrait-teal/50 focus:ring-2 focus:ring-portrait-teal/10 transition-all" placeholder="nama@email.com" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-portrait-slate uppercase tracking-wider mb-2">Subjek</label>
            <input v-model="form.subject" type="text"
              class="w-full px-4 py-3 bg-portrait-canvas border border-portrait-mist/80 rounded-[16px] text-sm text-portrait-ink placeholder:text-portrait-fog focus:outline-none focus:border-portrait-teal/50 focus:ring-2 focus:ring-portrait-teal/10 transition-all" placeholder="Ada yang bisa kami bantu?" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-portrait-slate uppercase tracking-wider mb-2">Pesan</label>
            <textarea v-model="form.message" rows="4" required
              class="w-full px-4 py-3 bg-portrait-canvas border border-portrait-mist/80 rounded-[16px] text-sm text-portrait-ink placeholder:text-portrait-fog focus:outline-none focus:border-portrait-teal/50 focus:ring-2 focus:ring-portrait-teal/10 transition-all resize-none" placeholder="Ceritakan kebutuhan bisnis Anda..."></textarea>
          </div>
          <button type="submit"
            class="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 font-display font-semibold text-sm text-white rounded-pill bg-portrait-ink hover:bg-portrait-teal transition-all duration-300 shadow-[0_4px_16px_rgba(8,48,76,0.2)] hover:-translate-y-0.5">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
            Kirim Pesan
          </button>
        </form>
        <Transition enter-active-class="transition-all duration-300" enter-from-class="opacity-0 -translate-y-2" enter-to-class="opacity-100 translate-y-0">
          <div v-if="submitted" class="mt-4 p-4 bg-pastel-mint/60 rounded-card border border-[#08304c]/10 text-center">
            <p class="text-sm text-portrait-teal font-medium">✓ Pesan terkirim! Kami akan segera menghubungi Anda.</p>
          </div>
        </Transition>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// ===== SEO =====
useSeoMeta({
  title: 'Hubungi WaJadi — Kami Siap Membantu',
  description: 'Hubungi tim WaJadi untuk pertanyaan, demo, atau konsultasi gratis seputar AI bot jualan online untuk bisnis Anda.',
  ogTitle: 'Hubungi WaJadi',
  ogDescription: 'Konsultasi gratis & demo AI bot jualan online.',
  ogType: 'website',
  ogUrl: 'https://wajadi.com/contact',
})

const form = reactive({ name: '', email: '', subject: '', message: '' })
const submitted = ref(false)

function submitForm() {
  // Frontend-only demo — wire to backend later
  submitted.value = true
  form.name = ''
  form.email = ''
  form.subject = ''
  form.message = ''
  setTimeout(() => submitted.value = false, 4000)
}

// ===== GSAP =====
gsap.registerPlugin(ScrollTrigger)
let ctx = null

onMounted(() => {
  ctx = gsap.context(() => {
    gsap.from('.hero-reveal', { y: 30, opacity: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out' })
    gsap.from('.contact-card', { y: 40, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out', delay: 0.3 })
    gsap.utils.toArray('.reveal-up').forEach((el) => {
      gsap.from(el, {
        y: 40, opacity: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      })
    })
    gsap.to('.parallax-slow', { yPercent: 16, ease: 'none', scrollTrigger: { trigger: '.contact-page', start: 'top top', end: 'bottom top', scrub: 1.5 } })
  })
  ScrollTrigger.refresh()
})

onUnmounted(() => {
  if (ctx) ctx.revert()
})
</script>