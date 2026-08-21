<template>
  <div class="landing overflow-x-clip">
    <!-- ============ HERO — center stack, 70px display ============ -->
    <section class="relative pt-24 pb-0 px-6">
      <!-- Soft neutral glow (very subtle) -->
      <div class="absolute inset-x-0 top-0 h-[480px] pointer-events-none hero-glow"
           style="background: radial-gradient(60% 80% at 50% 0%, rgba(24,24,37,0.035) 0%, rgba(255,255,255,0) 70%);"></div>

      <div class="max-w-page mx-auto text-center relative">
        <div class="hero-reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-badge bg-dialog-snow border border-dialog-ash/25 text-dialog-graphite text-[13px] font-medium">
          <span class="w-1.5 h-1.5 rounded-full bg-dialog-tangerine"></span>
          AI Sales Bot untuk UMKM Indonesia
        </div>

        <h1 class="hero-reveal mt-6 font-display font-light text-[44px] sm:text-display text-dialog-carbon tracking-tightneg leading-[1.12] max-w-4xl mx-auto">
          Jualan online jadi semudah <span class="italic">ngobrol</span>
        </h1>

        <p class="hero-reveal mt-6 text-[17px] sm:text-lg text-dialog-stone leading-relaxed max-w-xl mx-auto">
          WaJadi mengubah toko Anda jadi AI bot yang melayani pelanggan, menerima pesanan, dan memproses pembayaran — otomatis 24/7 di WhatsApp & Telegram.
        </p>

        <!-- Inline email capture + CTA -->
        <div class="hero-reveal mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <input
            type="email"
            placeholder="Masukkan email toko Anda"
            class="w-full sm:w-72 px-4 py-3.5 bg-transparent border-b-2 border-dialog-carbon text-dialog-carbon placeholder:text-dialog-pebble text-[15px] focus:outline-none focus:border-dialog-tangerine transition-colors rounded-none"
          />
          <a href="/price" class="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-pill bg-dialog-tangerine text-dialog-carbon text-[15px] font-semibold shadow-subtle-2 hover:bg-[#f7a065] hover:-translate-y-px transition-all duration-200 whitespace-nowrap">
            Mulai Gratis
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
          </a>
        </div>

        <!-- Trust badges row -->
        <div class="hero-reveal mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[13px] text-dialog-stone">
          <span class="inline-flex items-center gap-1.5">
            <span class="text-dialog-tangerine text-sm">★★★★★</span> 4.9/5 · 500+ ulasan
          </span>
          <span class="inline-flex items-center gap-1.5">
            <span class="w-4 h-4 rounded-full bg-dialog-carbon text-dialog-snow text-[9px] flex items-center justify-center font-semibold">W</span>
            Dipercaya 5.000+ toko
          </span>
          <span class="inline-flex items-center gap-1.5">
            <svg class="w-4 h-4 text-dialog-graphite" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
            Tanpa kartu kredit
          </span>
        </div>
      </div>

      <!-- ============ BROWSER MOCKUP FRAME ============ -->
      <div class="hero-mockup relative max-w-4xl mx-auto mt-14 px-4">
        <div class="bg-dialog-snow rounded-card shadow-fade-up border border-dialog-ash/20 overflow-hidden">
          <!-- Browser chrome -->
          <div class="flex items-center gap-2 px-5 py-3.5 border-b border-dialog-ash/15 bg-dialog-fog/60">
            <span class="w-3 h-3 rounded-full bg-dialog-dusty-rose"></span>
            <span class="w-3 h-3 rounded-full bg-dialog-tangerine"></span>
            <span class="w-3 h-3 rounded-full bg-dialog-ash"></span>
            <div class="ml-4 flex-1 max-w-xs h-6 rounded-lg bg-dialog-snow border border-dialog-ash/20 flex items-center px-3 text-[11px] text-dialog-pebble">
              wajadi.com/demo
            </div>
          </div>
          <!-- Mockup interior: chat UI skeleton -->
          <div class="grid md:grid-cols-5 gap-0">
            <!-- Left: chat list -->
            <div class="hidden md:block border-r border-dialog-ash/15 p-4 space-y-3">
              <div v-for="n in 4" :key="n" class="flex items-center gap-3">
                <div class="w-9 h-9 rounded-full bg-dialog-fog shrink-0"></div>
                <div class="flex-1 space-y-1.5">
                  <div class="h-2.5 rounded bg-dialog-fog w-3/4"></div>
                  <div class="h-2 rounded bg-dialog-ash/25 w-1/2"></div>
                </div>
              </div>
            </div>
            <!-- Right: conversation -->
            <div class="md:col-span-4 p-6 space-y-4 bg-dialog-snow">
              <div class="flex items-center gap-3 pb-3 border-b border-dialog-ash/15">
                <div class="w-10 h-10 rounded-full bg-dialog-carbon flex items-center justify-center text-dialog-snow text-sm font-semibold">W</div>
                <div>
                  <p class="text-[14px] font-semibold text-dialog-carbon">WaJadi Bot</p>
                  <p class="text-[11px] text-dialog-stone flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-[#22c55e]"></span> Online — balas otomatis</p>
                </div>
              </div>
              <div class="space-y-3 max-w-[85%]">
                <div class="bg-dialog-fog rounded-cardInner rounded-bl-none px-4 py-3 text-[13.5px] text-dialog-midnight leading-relaxed">
                  Halo! 👋 Mau pesan <strong>Kaos Premium</strong> yang tadi dilihat?
                </div>
                <div class="bg-dialog-snow border border-dialog-ash/25 rounded-cardInner rounded-br-none px-4 py-3 text-[13.5px] text-dialog-midnight leading-relaxed ml-auto max-w-[85%]">
                  Iya kak, ukuran L warna navy ada? 🛒
                </div>
                <div class="bg-dialog-fog rounded-cardInner rounded-bl-none px-4 py-3 text-[13.5px] text-dialog-midnight leading-relaxed">
                  Ada kak! Stok 12 pcs. Harga <strong>Rp 149.000</strong> + ongkir gratis. Mau langsung checkout? 🚀
                </div>
                <div class="bg-dialog-snow border border-dialog-ash/25 rounded-cardInner rounded-br-none px-4 py-3 text-[13.5px] text-dialog-midnight leading-relaxed ml-auto max-w-[85%]">
                  Gas! Ini sudah termasuk pembayaran otomatis ya? 💳
                </div>
                <div class="bg-dialog-fog rounded-cardInner rounded-bl-none px-4 py-3 text-[13.5px] text-dialog-midnight leading-relaxed">
                  ✅ Betul! Klik tombol di bawah untuk bayar via QRIS / transfer, pesanan langsung masuk ke toko Anda.
                </div>
                <!-- Checkout button -->
                <div class="pt-1">
                  <div class="inline-flex items-center gap-2 px-4 py-2.5 rounded-pill bg-dialog-tangerine text-dialog-carbon text-[13px] font-semibold shadow-subtle-2">
                    💳 Checkout Sekarang — Rp 149.000
                  </div>
                </div>
                <div class="flex items-center gap-2 text-[11px] text-dialog-pebble">
                  <span class="typing-dots"><span></span><span></span><span></span></span>
                  WaJadi sedang memproses pesanan…
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ LOGO / TRUST MARQUEE ============ -->
    <section class="py-10 border-y border-dialog-ash/15 bg-dialog-snow/50 mt-16 overflow-hidden">
      <div class="marquee-track flex items-center gap-14 whitespace-nowrap px-6">
        <template v-for="n in 2" :key="n">
          <span class="text-[13px] font-medium uppercase tracking-wider text-dialog-ash inline-flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-dialog-tangerine"></span> Checkout Otomatis</span>
          <span class="text-[13px] font-medium uppercase tracking-wider text-dialog-ash inline-flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-dialog-carbon"></span> AI Sales 24/7</span>
          <span class="text-[13px] font-medium uppercase tracking-wider text-dialog-ash inline-flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-dialog-graphite"></span> Katalog Digital</span>
          <span class="text-[13px] font-medium uppercase tracking-wider text-dialog-ash inline-flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-dialog-dusty-rose"></span> QRIS & Transfer</span>
          <span class="text-[13px] font-medium uppercase tracking-wider text-dialog-ash inline-flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-dialog-stone"></span> Tanpa Coding</span>
        </template>
      </div>
    </section>

    <!-- ============ FEATURE — alternating 2-col ============ -->
    <section class="max-w-page mx-auto px-6 py-24">
      <div class="grid md:grid-cols-2 gap-16 items-center">
        <div class="reveal-up">
          <span class="inline-flex px-3.5 py-1.5 rounded-badge bg-dialog-snow border border-dialog-ash/25 text-dialog-graphite text-[12px] font-medium">AI Sales Bot</span>
          <h2 class="mt-5 font-display font-light text-heading-lg text-dialog-carbon tracking-tightneg leading-[1.15]">
            Sales terbaik Anda,<br />yang tak pernah tidur
          </h2>
          <p class="mt-5 text-[16px] text-dialog-stone leading-relaxed max-w-md">
            Bot menjawab pertanyaan, merekomendasikan produk, dan menutup penjualan seperti sales terbaik Anda — 24/7 tanpa capek, tanpa libur.
          </p>
          <ul class="mt-6 space-y-3 text-[15px] text-dialog-midnight">
            <li class="flex items-center gap-3"><svg class="w-4 h-4 text-dialog-tangerine shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg> Balas otomatis dengan bahasa natural</li>
            <li class="flex items-center gap-3"><svg class="w-4 h-4 text-dialog-tangerine shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg> Rekomendasi produk cerdas</li>
            <li class="flex items-center gap-3"><svg class="w-4 h-4 text-dialog-tangerine shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg> Tutup penjualan tanpa campur tangan</li>
          </ul>
        </div>
        <div class="reveal-up">
          <div class="bg-dialog-snow rounded-card shadow-subtle border border-dialog-ash/20 p-8">
            <div class="flex items-center gap-3">
              <div class="w-11 h-11 rounded-full bg-dialog-carbon flex items-center justify-center text-dialog-snow text-sm font-semibold">W</div>
              <div class="flex-1">
                <div class="h-3 rounded bg-dialog-fog w-2/3"></div>
                <div class="h-2.5 rounded bg-dialog-ash/25 w-1/3 mt-2"></div>
              </div>
              <span class="text-[11px] text-dialog-stone">hari ini</span>
            </div>
            <div class="mt-6 space-y-3">
              <div class="h-4 rounded bg-dialog-fog w-3/4"></div>
              <div class="h-4 rounded bg-dialog-fog w-1/2 ml-auto"></div>
              <div class="h-4 rounded bg-dialog-ash/20 w-2/3"></div>
              <div class="h-10 rounded-pill bg-dialog-tangerine/90 w-56 mt-4"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ STATS ============ -->
    <section class="bg-dialog-snow border-y border-dialog-ash/15">
      <div class="max-w-page mx-auto px-6 py-20 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
        <div v-for="s in stats" :key="s.label" class="reveal-up">
          <p class="font-display font-light text-[44px] text-dialog-carbon leading-none">
            <span class="counter" :data-target="s.value">{{ s.prefix }}0</span><span class="text-dialog-tangerine">{{ s.suffix }}</span>
          </p>
          <p class="mt-3 text-[13px] text-dialog-stone">{{ s.label }}</p>
        </div>
      </div>
    </section>

    <!-- ============ PROBLEM / SOLUTION ============ -->
    <section class="max-w-page mx-auto px-6 py-24">
      <div class="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <!-- Without -->
        <div class="reveal-up bg-dialog-fog rounded-card p-8">
          <span class="inline-flex px-3.5 py-1.5 rounded-badge bg-dialog-snow border border-dialog-ash/25 text-dialog-stone text-[12px] font-medium">Tanpa WaJadi</span>
          <h3 class="mt-5 font-display text-heading-sm font-light text-dialog-midnight">E-commerce ribet</h3>
          <ul class="mt-5 space-y-3.5">
            <li v-for="p in problems" :key="p" class="flex items-start gap-3 text-[14.5px] text-dialog-stone">
              <svg class="w-4 h-4 text-dialog-ash mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
              {{ p }}
            </li>
          </ul>
        </div>
        <!-- With -->
        <div class="reveal-up bg-dialog-snow rounded-card shadow-subtle border border-dialog-ash/20 p-8">
          <span class="inline-flex px-3.5 py-1.5 rounded-badge bg-dialog-carbon text-dialog-snow text-[12px] font-medium">Dengan WaJadi</span>
          <h3 class="mt-5 font-display text-heading-sm font-light text-dialog-carbon">Chat yang menjual</h3>
          <ul class="mt-5 space-y-3.5">
            <li v-for="s in solutions" :key="s" class="flex items-start gap-3 text-[14.5px] text-dialog-midnight">
              <svg class="w-4 h-4 text-dialog-tangerine mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
              {{ s }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- ============ FEATURES GRID ============ -->
    <section class="bg-dialog-snow border-y border-dialog-ash/15">
      <div class="max-w-page mx-auto px-6 py-24">
        <div class="text-center max-w-2xl mx-auto reveal-up">
          <span class="inline-flex px-3.5 py-1.5 rounded-badge bg-dialog-fog text-dialog-graphite text-[12px] font-medium">Fitur Lengkap</span>
          <h2 class="mt-5 font-display font-light text-[38px] sm:text-heading-lg text-dialog-carbon tracking-tightneg leading-[1.15]">
            Semua yang Anda butuhkan untuk jualan
          </h2>
          <p class="mt-5 text-[16px] text-dialog-stone leading-relaxed">Satu platform, semua alat penjualan — dari katalog sampai pembayaran.</p>
        </div>
        <div class="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div v-for="(f, i) in features" :key="f.title" class="feature-card reveal-up bg-dialog-fog rounded-card p-7 hover:bg-dialog-snow hover:shadow-subtle transition-all duration-300" :style="{ transitionDelay: (i % 3) * 60 + 'ms' }">
            <div class="w-11 h-11 rounded-xl bg-dialog-snow border border-dialog-ash/25 flex items-center justify-center mb-5">
              <svg class="w-5 h-5 text-dialog-carbon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" :d="f.icon"/></svg>
            </div>
            <h3 class="font-display text-[19px] font-normal text-dialog-carbon">{{ f.title }}</h3>
            <p class="mt-2.5 text-[14px] text-dialog-stone leading-relaxed">{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ HOW IT WORKS ============ -->
    <section class="max-w-page mx-auto px-6 py-24">
      <div class="text-center max-w-2xl mx-auto reveal-up">
        <span class="inline-flex px-3.5 py-1.5 rounded-badge bg-dialog-snow border border-dialog-ash/25 text-dialog-graphite text-[12px] font-medium">Cara Kerja</span>
        <h2 class="mt-5 font-display font-light text-[38px] sm:text-heading-lg text-dialog-carbon tracking-tightneg leading-[1.15]">
          Live dalam 5 menit
        </h2>
      </div>
      <div class="mt-14 grid md:grid-cols-3 gap-10 max-w-4xl mx-auto">
        <div v-for="(step, i) in steps" :key="step.title" class="reveal-up text-center relative">
          <div v-if="i < steps.length - 1" class="hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-dialog-ash/30"></div>
          <div class="w-16 h-16 mx-auto rounded-full bg-dialog-snow border border-dialog-ash/30 flex items-center justify-center font-display text-xl font-light text-dialog-carbon">{{ i + 1 }}</div>
          <h3 class="mt-5 font-display text-heading-sm font-normal text-dialog-carbon">{{ step.title }}</h3>
          <p class="mt-2.5 text-[14px] text-dialog-stone leading-relaxed max-w-[240px] mx-auto">{{ step.desc }}</p>
        </div>
      </div>
      <div class="text-center mt-12 reveal-up">
        <a href="/price" class="inline-flex items-center gap-2 px-8 py-3.5 rounded-pill bg-dialog-tangerine text-dialog-carbon text-[15px] font-semibold shadow-subtle-2 hover:bg-[#f7a065] hover:-translate-y-px transition-all duration-200">
          Mulai Sekarang — Gratis
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
        </a>
      </div>
    </section>

    <!-- ============ TESTIMONIALS (carousel) ============ -->
    <section class="bg-dialog-snow border-y border-dialog-ash/15 overflow-hidden">
      <div class="max-w-page mx-auto px-6 py-24">
        <div class="text-center max-w-2xl mx-auto reveal-up">
          <span class="inline-flex px-3.5 py-1.5 rounded-badge bg-dialog-fog text-dialog-graphite text-[12px] font-medium">Testimoni</span>
          <h2 class="mt-5 font-display font-light text-[38px] sm:text-heading-lg text-dialog-carbon tracking-tightneg leading-[1.15]">
            Dipercaya pemilik toko
          </h2>
        </div>
        <div class="mt-14 grid md:grid-cols-3 gap-5">
          <figure v-for="(t, i) in testimonials" :key="t.name" class="reveal-up bg-dialog-fog rounded-card p-7" :style="{ transitionDelay: (i % 3) * 80 + 'ms' }">
            <div class="text-dialog-tangerine text-sm tracking-widest">★★★★★</div>
            <blockquote class="mt-4 text-[14.5px] text-dialog-midnight leading-relaxed">"{{ t.quote }}"</blockquote>
            <figcaption class="mt-6 flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-dialog-carbon text-dialog-snow text-[13px] font-semibold flex items-center justify-center">{{ t.initials }}</div>
              <div>
                <p class="text-[14px] font-medium text-dialog-carbon">{{ t.name }}</p>
                <p class="text-[12px] text-dialog-stone">{{ t.role }}</p>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- ============ PRICING TEASER ============ -->
    <section class="max-w-page mx-auto px-6 py-24">
      <div class="reveal-up bg-dialog-carbon rounded-card p-12 md:p-16 text-center relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-dialog-tangerine/10"></div>
        <div class="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-dialog-tangerine/5"></div>
        <div class="relative">
          <span class="inline-flex px-3.5 py-1.5 rounded-badge bg-white/10 text-dialog-snow/80 text-[12px] font-medium">Harga Mulai</span>
          <h2 class="mt-5 font-display font-light text-[34px] sm:text-heading-lg text-dialog-snow tracking-tightneg leading-[1.15] max-w-2xl mx-auto">
            Gratis untuk memulai. Tanpa kartu kredit.
          </h2>
          <p class="mt-4 text-dialog-snow/60 max-w-md mx-auto">Coba semua fitur selama 14 hari. Upgrade kapan saja sesuai pertumbuhan toko Anda.</p>
          <div class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="/price" class="inline-flex items-center gap-2 px-8 py-3.5 rounded-pill bg-dialog-tangerine text-dialog-carbon text-[15px] font-semibold shadow-subtle-2 hover:bg-[#f7a065] hover:-translate-y-px transition-all duration-200">
              Lihat Harga
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </a>
            <a href="/contact" class="inline-flex items-center gap-2 px-8 py-3.5 rounded-pill bg-dialog-snow text-dialog-carbon text-[15px] font-semibold hover:bg-dialog-fog transition-all duration-200">
              Konsultasi Gratis
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ FAQ ============ -->
    <section class="max-w-3xl mx-auto px-6 pb-24">
      <div class="text-center reveal-up">
        <span class="inline-flex px-3.5 py-1.5 rounded-badge bg-dialog-snow border border-dialog-ash/25 text-dialog-graphite text-[12px] font-medium">FAQ</span>
        <h2 class="mt-5 font-display font-light text-[34px] sm:text-heading-lg text-dialog-carbon tracking-tightneg leading-[1.15]">Pertanyaan umum</h2>
      </div>
      <div class="mt-12 space-y-3">
        <div v-for="(faq, i) in faqs" :key="faq.q" class="faq-item reveal-up bg-dialog-snow rounded-card border border-dialog-ash/20 overflow-hidden">
          <button
            class="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
            @click="toggleFaq(i)"
            :aria-expanded="openFaq === i"
          >
            <span class="font-medium text-[15.5px] text-dialog-carbon">{{ faq.q }}</span>
            <svg class="w-4 h-4 text-dialog-stone shrink-0 transition-transform duration-300" :class="openFaq === i ? 'rotate-45' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
          </button>
          <div class="faq-answer overflow-hidden transition-all duration-300 ease-in-out" :style="openFaq === i ? 'max-height: 400px' : 'max-height: 0px'">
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
  title: 'WaJadi — AI Bot Jualan Online untuk UMKM, Tanpa Ribet',
  description: 'WaJadi mengubah toko online Anda jadi AI bot pintar yang melayani pelanggan, menerima pesanan, dan memproses pembayaran otomatis 24/7 di WhatsApp & Telegram.',
  ogTitle: 'WaJadi — AI Bot Jualan Online untuk UMKM',
  ogDescription: 'Chat-based shopping, katalog digital, pembayaran & checkout otomatis. Ganti toko online ribet jadi chatbot pintar.',
  ogType: 'website',
  ogUrl: 'https://wajadi.com',
})

// ===== Data =====
const stats = [
  { value: 5000, suffix: '+', prefix: '', label: 'Toko Aktif' },
  { value: 120, suffix: 'K', prefix: '', label: 'Pesanan / Bulan' },
  { value: 98, suffix: '%', prefix: '', label: 'Respon Otomatis' },
  { value: 240, suffix: '%', prefix: '', label: 'Rata-rata Kenaikan' },
]

const problems = [
  'Pelanggan bertanya berulang — tim kewalahan jawab chat',
  'Katalog tersebar di Instagram, WA, dan marketplace',
  'Checkout manual: konfirmasi, cek transfer, update status',
  'Toko tutup jam 9 malam, pesanan hilang saat Anda tidur',
]

const solutions = [
  'AI bot menjawab pertanyaan pelanggan otomatis 24/7',
  'Semua produk dalam satu katalog digital',
  'Checkout otomatis: QRIS & transfer terverifikasi',
  'Bot tetap melayani walau Anda offline',
]

const features = [
  { title: 'AI Sales Bot', desc: 'Bot pintar yang menjawab, merekomendasikan, dan menutup penjualan seperti sales terbaik — 24/7 tanpa capek.', icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z' },
  { title: 'Chat-Based Shopping', desc: 'Pelanggan belanja langsung dari chat — lihat katalog, pilih varian, checkout tanpa pindah aplikasi.', icon: 'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z' },
  { title: 'Katalog Digital', desc: 'Kelola produk, stok, varian, dan harga dari dashboard simpel. Update sekali, langsung live di semua channel.', icon: 'M4 6h16M4 10h16M4 14h10M4 18h7' },
  { title: 'Pembayaran Otomatis', desc: 'QRIS, transfer bank, dan e-wallet terverifikasi otomatis. Tidak perlu cek mutasi manual lagi.', icon: 'M3 10h18M7 15h2m4 0h4M5 21h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z' },
  { title: 'Integrasi Mudah', desc: 'Sambungkan ke WhatsApp, Telegram, Instagram, dan marketplace favorit dalam beberapa klik.', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' },
  { title: 'Analitik Penjualan', desc: 'Pantau pesanan, pendapatan, dan produk terlaris real-time dari dashboard yang intuitif.', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
]

const steps = [
  { title: 'Daftar & Setup', desc: 'Buat akun gratis, beri nama toko, pilih channel yang ingin dihubungkan.' },
  { title: 'Upload Produk', desc: 'Tambah produk, foto, harga, dan stok. Atau impor otomatis dari katalog yang ada.' },
  { title: 'Jualan Otomatis', desc: 'Bagikan link bot ke pelanggan. AI bot mulai melayani dan menjual untuk Anda.' },
]

const testimonials = [
  { quote: 'Dulu saya jawab chat sampai jam 12 malam. Sekarang bot WaJadi yang balas, saya tinggal packing. Penjualan naik 3x lipat!', name: 'Rina Wulandari', role: 'Toko Fashion, Bandung', initials: 'RW' },
  { quote: 'Checkout otomatisnya luar biasa. Pembayaran QRIS langsung terverifikasi, tidak ada lagi "kak sudah transfer belum?"', name: 'Andi Pratama', role: 'Kopi & Kue, Yogyakarta', initials: 'AP' },
  { quote: 'Setup cuma 10 menit. Katalog, harga, stok — semua rapi. Pelanggan suka karena bisa belanja langsung dari chat.', name: 'Sari Dewi', role: 'UMKM Skincare, Surabaya', initials: 'SD' },
]

const faqs = [
  { q: 'Apakah WaJadi cocok untuk bisnis saya yang masih kecil?', a: 'Sangat cocok! WaJadi dirancang khusus untuk UMKM. Mulai gratis, tanpa biaya setup, dan upgrade kapan saja saat bisnis tumbuh.' },
  { q: 'Apakah saya perlu bisa coding?', a: 'Tidak sama sekali. Semua dilakukan lewat dashboard yang ramah pengguna — tambah produk, atur harga, hubungkan channel dalam hitungan klik.' },
  { q: 'Channel apa saja yang didukung?', a: 'WaJadi mendukung WhatsApp, Telegram, dan Instagram. Integrasi marketplace seperti Tokopedia dan Shopee sedang dikembangkan.' },
  { q: 'Bagaimana sistem pembayarannya?', a: 'Pelanggan membayar via QRIS, transfer bank, atau e-wallet. Sistem memverifikasi pembayaran otomatis sehingga pesanan langsung masuk.' },
  { q: 'Apakah ada biaya tersembunyi?', a: 'Tidak ada. Harga transparan di halaman Harga, tanpa biaya tersembunyi. Anda hanya membayar sesuai paket yang dipilih.' },
  { q: 'Bisakah saya mencoba sebelum membayar?', a: 'Bisa! Semua paket berbayar punya masa uji coba 14 hari gratis, tanpa kartu kredit.' },
]

const openFaq = ref(0)
function toggleFaq(i) {
  openFaq.value = openFaq.value === i ? -1 : i
}

// ===== GSAP =====
gsap.registerPlugin(ScrollTrigger)
let ctx = null

onMounted(() => {
  ctx = gsap.context(() => {
    gsap.from('.hero-reveal', { y: 28, opacity: 0, duration: 0.75, stagger: 0.12, ease: 'power3.out' })

    gsap.from('.hero-mockup', {
      y: 50, opacity: 0, duration: 0.9, ease: 'power3.out', delay: 0.35,
      scrollTrigger: { trigger: '.hero-mockup', start: 'top 95%', once: true },
    })

    gsap.utils.toArray('.reveal-up').forEach((el) => {
      gsap.from(el, {
        y: 36, opacity: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      })
    })

    gsap.utils.toArray('.feature-card').forEach((el, i) => {
      gsap.from(el, {
        y: 30, opacity: 0, duration: 0.6, ease: 'power3.out', delay: (i % 3) * 0.08,
        scrollTrigger: { trigger: el, start: 'top 94%', once: true },
      })
    })

    // Counters
    gsap.utils.toArray('.counter').forEach((el) => {
      const target = Number(el.dataset.target)
      const obj = { val: 0 }
      gsap.to(obj, {
        val: target, duration: 2, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        onUpdate: () => { el.textContent = obj.val.toLocaleString('id-ID', { maximumFractionDigits: 1 }) },
      })
    })

    // Typing dots pulse
    gsap.utils.toArray('.typing-dots').forEach((dots) => {
      gsap.to(dots.children, { y: -3, opacity: 0.4, duration: 0.5, stagger: 0.15, yoyo: true, repeat: -1, ease: 'sine.inOut' })
    })

    // Hero glow drift
    gsap.to('.hero-glow', { y: 30, duration: 6, yoyo: true, repeat: -1, ease: 'sine.inOut' })

    // Marquee scroll
    gsap.to('.marquee-track', { xPercent: -50, duration: 22, repeat: -1, ease: 'none' })
  })
  ScrollTrigger.refresh()
})

onUnmounted(() => {
  if (ctx) ctx.revert()
})
</script>

<style scoped>
.typing-dots span {
  display: inline-block;
  width: 4px;
  height: 4px;
  border-radius: 9999px;
  background: #949494;
  margin-right: 3px;
}
</style>
