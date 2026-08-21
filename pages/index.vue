<template>
  <div class="landing">
    <!-- ============ HERO ============ -->
    <section class="hero relative overflow-hidden pt-32 pb-24 px-6">
      <!-- Pastel blobs -->
      <div class="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-pastel-sky/50 blur-3xl parallax-slow"></div>
      <div class="absolute top-40 -right-40 w-[520px] h-[520px] rounded-full bg-pastel-peach/40 blur-3xl parallax-fast"></div>
      <div class="absolute bottom-0 left-1/3 w-72 h-72 rounded-full bg-pastel-mint/40 blur-3xl"></div>

      <div class="max-w-6xl mx-auto relative grid lg:grid-cols-2 gap-14 items-center">
        <!-- Left: Copy -->
        <div class="text-center lg:text-left">
          <div class="hero-badge inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-xl border border-portrait-mist/70 rounded-pill shadow-sm">
            <span class="relative flex h-2.5 w-2.5">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            <span class="text-xs font-semibold text-portrait-ink tracking-wide">Platform AI Bot Jualan #1 untuk UMKM</span>
          </div>

          <h1 class="mt-6 font-display text-[52px] sm:text-[64px] lg:text-[72px] leading-[1.02] tracking-[-0.045em] font-bold text-portrait-ink">
            <span class="hero-line block">Jualan Online</span>
            <span class="hero-line block">Jadi Semudah</span>
            <span class="hero-line block">
              <span class="italic text-transparent bg-clip-text bg-gradient-to-r from-rainbow-blue via-rainbow-magenta via-rainbow-red to-rainbow-orange">Chat</span>
            </span>
          </h1>

          <p class="hero-sub mt-6 max-w-xl mx-auto lg:mx-0 text-lg text-portrait-iron leading-relaxed">
            WaJadi mengubah toko online Anda jadi <strong class="text-portrait-ink font-semibold">AI bot pintar</strong> yang melayani pelanggan, menerima pesanan, dan memproses pembayaran — otomatis 24/7 di WhatsApp & Telegram.
          </p>

          <div class="hero-cta mt-9 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <a href="/price" class="group relative inline-flex items-center justify-center gap-2 px-8 py-4 font-display font-semibold text-white rounded-pill bg-portrait-ink hover:bg-portrait-teal transition-all duration-300 shadow-[0_8px_24px_rgba(8,48,76,0.25)] hover:shadow-[0_12px_32px_rgba(8,48,76,0.35)] hover:-translate-y-0.5">
              Mulai Gratis
              <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </a>
            <a href="/contact" class="relative inline-flex items-center justify-center px-8 py-4 font-display font-semibold text-portrait-ink bg-white rounded-pill border border-portrait-mist hover:border-portrait-teal/40 transition-all duration-300">
              <span class="absolute inset-0 rounded-pill p-[1.5px] bg-gradient-to-r from-rainbow-blue via-rainbow-magenta to-rainbow-red opacity-0 group-hover:opacity-100 transition-opacity"></span>
              Lihat Demo
            </a>
          </div>

          <div class="hero-trust mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-portrait-slate">
            <span class="inline-flex items-center gap-1.5"><svg class="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg> Tanpa coding</span>
            <span class="inline-flex items-center gap-1.5"><svg class="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg> Siap pakai 5 menit</span>
            <span class="inline-flex items-center gap-1.5"><svg class="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg> Tanpa biaya server</span>
          </div>
        </div>

        <!-- Right: Chat Mockup -->
        <div class="relative hidden lg:block">
          <div class="hero-mockup relative mx-auto max-w-md">
            <div class="absolute -inset-4 bg-gradient-to-tr from-pastel-sky/40 via-pastel-mint/30 to-pastel-peach/40 rounded-[36px] blur-2xl"></div>
            <div class="relative bg-white rounded-[28px] border border-portrait-mist/60 shadow-[0_20px_60px_rgba(8,48,76,0.15)] overflow-hidden">              <!-- Mockup header -->
              <div class="flex items-center gap-3 px-5 py-4 border-b border-portrait-mist/60 bg-portrait-canvas/60">
                <div class="w-10 h-10 rounded-full bg-gradient-to-br from-portrait-teal to-portrait-ink flex items-center justify-center text-white font-display font-bold text-sm">W</div>
                <div class="flex-1">
                  <p class="font-display font-semibold text-sm text-portrait-ink">WaJadi Bot</p>
                  <p class="text-[11px] text-green-600 font-medium">● Online — balas otomatis</p>
                </div>
                <div class="flex gap-1.5">
                  <span class="w-2.5 h-2.5 rounded-full bg-pastel-peach"></span>
                  <span class="w-2.5 h-2.5 rounded-full bg-pastel-mint"></span>
                  <span class="w-2.5 h-2.5 rounded-full bg-pastel-sky"></span>
                </div>
              </div>
              <!-- Chat body -->
              <div class="p-5 space-y-3 bg-portrait-canvas/30 min-h-[380px]">
                <div class="chat-msg chat-in max-w-[85%]">
                  <div class="bg-white border border-portrait-mist/60 rounded-2xl rounded-tl-sm px-4 py-2.5 text-sm text-portrait-body shadow-sm">
                    Halo! 👋 Mau pesan <strong class="text-portrait-ink">Kaos Premium</strong> yang tadi dilihat?
                  </div>
                </div>
                <div class="chat-msg chat-out max-w-[85%] ml-auto">
                  <div class="bg-portrait-ink text-white rounded-2xl rounded-tr-sm px-4 py-2.5 text-sm shadow-sm">
                    Iya kak, ukuran L warna navy ada? 🛒
                  </div>
                </div>
                <div class="chat-msg chat-in max-w-[85%]">
                  <div class="bg-white border border-portrait-mist/60 rounded-2xl rounded-tl-sm px-4 py-2.5 text-sm text-portrait-body shadow-sm">
                    Ada kak! Stok 12 pcs. Harga <strong class="text-portrait-ink">Rp 149.000</strong> + ongkir gratis. Mau langsung <strong class="text-portrait-teal">checkout</strong>? 🚀
                  </div>
                </div>
                <div class="chat-msg chat-out max-w-[85%] ml-auto">
                  <div class="bg-portrait-ink text-white rounded-2xl rounded-tr-sm px-4 py-2.5 text-sm shadow-sm">
                    Gas! Ini sudah termasuk pembayaran otomatis ya? 💳
                  </div>
                </div>
                <div class="chat-msg chat-in max-w-[85%]">
                  <div class="bg-white border border-portrait-mist/60 rounded-2xl rounded-tl-sm px-4 py-2.5 text-sm text-portrait-body shadow-sm">
                    ✅ Betul! Klik tombol di bawah untuk bayar via QRIS / transfer, pesanan langsung masuk ke toko Anda.
                  </div>
                </div>
                <div class="chat-msg chat-in">
                  <button class="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-rainbow-blue via-rainbow-magenta to-rainbow-red text-white text-sm font-display font-semibold shadow-lg">
                    💳 Checkout Sekarang — Rp 149.000
                  </button>
                </div>
                <div class="chat-msg chat-in">
                  <div class="flex items-center gap-2 text-[11px] text-portrait-slate">
                    <span class="typing-dots"><span></span><span></span><span></span></span>
                    WaJadi sedang memproses pesanan…
                  </div>
                </div>
              </div>
            </div>
            <!-- Floating badges — baris di bawah card (tidak pernah overlap chat) -->
            <div class="relative mt-5 grid grid-cols-2 gap-4">
              <div class="float-badge bg-white rounded-2xl border border-portrait-mist/60 shadow-xl px-4 py-3 flex items-center gap-3">
                <div class="w-9 h-9 rounded-xl bg-pastel-mint flex items-center justify-center shrink-0">
                  <svg class="w-4.5 h-4.5 text-portrait-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                </div>
                <div>
                  <p class="font-display font-bold text-lg text-portrait-ink leading-none">98%</p>
                  <p class="text-[11px] text-portrait-slate mt-0.5">Pesanan otomatis</p>
                </div>
              </div>
              <div class="float-badge bg-white rounded-2xl border border-portrait-mist/60 shadow-xl px-4 py-3 flex items-center gap-3">
                <div class="w-9 h-9 rounded-xl bg-pastel-peach flex items-center justify-center shrink-0">
                  <svg class="w-4.5 h-4.5 text-portrait-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>
                </div>
                <div>
                  <p class="font-display font-bold text-lg text-portrait-ink leading-none">+240%</p>
                  <p class="text-[11px] text-portrait-slate mt-0.5">Kenaikan penjualan</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ MARQUEE TRUST STRIP ============ -->
    <section class="marquee-section py-8 border-y border-portrait-mist/50 bg-white/50 overflow-hidden">
      <div class="marquee-track flex items-center gap-12 whitespace-nowrap">
        <template v-for="n in 2" :key="n">
          <span class="inline-flex items-center gap-2 text-sm font-semibold text-portrait-slate uppercase tracking-wider"><svg class="w-4 h-4 text-portrait-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg> Checkout Otomatis</span>
          <span class="inline-flex items-center gap-2 text-sm font-semibold text-portrait-slate uppercase tracking-wider"><svg class="w-4 h-4 text-portrait-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg> AI Sales 24/7</span>
          <span class="inline-flex items-center gap-2 text-sm font-semibold text-portrait-slate uppercase tracking-wider"><svg class="w-4 h-4 text-portrait-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h2m4 0h4M5 21h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg> Katalog Digital</span>
          <span class="inline-flex items-center gap-2 text-sm font-semibold text-portrait-slate uppercase tracking-wider"><svg class="w-4 h-4 text-portrait-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg> QRIS & Transfer</span>
          <span class="inline-flex items-center gap-2 text-sm font-semibold text-portrait-slate uppercase tracking-wider"><svg class="w-4 h-4 text-portrait-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg> Tanpa Coding</span>
        </template>
      </div>
    </section>

    <!-- ============ STATS ============ -->
    <section class="stats-section py-20 px-6">
      <div class="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <div v-for="(stat, i) in stats" :key="stat.label" class="stat-item">
          <p class="font-display text-4xl md:text-5xl font-bold text-portrait-ink">
            <span class="counter" :data-target="stat.value">{{ stat.prefix }}0</span><span class="text-portrait-teal">{{ stat.suffix }}</span>
          </p>
          <p class="mt-2 text-sm text-portrait-slate font-medium">{{ stat.label }}</p>
        </div>
      </div>
    </section>

    <!-- ============ PROBLEM → SOLUTION ============ -->
    <section class="problem-section relative py-24 px-6 overflow-hidden">
      <div class="absolute top-20 right-0 w-80 h-80 rounded-full bg-pastel-peach/30 blur-3xl parallax-slow"></div>
      <div class="max-w-6xl mx-auto relative">
        <div class="text-center reveal-up max-w-2xl mx-auto">
          <p class="font-body text-[11px] font-semibold text-portrait-slate uppercase tracking-[0.16em]">Masalah & Solusi</p>
          <h2 class="mt-3 font-display text-4xl md:text-5xl font-bold tracking-[-0.03em] text-portrait-ink leading-tight">
            E-commerce Ribet? <br><span class="italic text-transparent bg-clip-text bg-gradient-to-r from-rainbow-blue to-rainbow-magenta">Ganti dengan Chat</span>
          </h2>
        </div>

        <div class="mt-16 grid md:grid-cols-2 gap-8 items-stretch">
          <!-- Problems -->
          <div class="reveal-up bg-white rounded-card p-8 border border-portrait-mist/60 shadow-[0_1px_2px_rgba(0,0,0,0.02),0_4px_12px_rgba(0,0,0,0.04)]">
            <div class="flex items-center gap-3 mb-6">
              <div class="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                <svg class="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
              </div>
              <h3 class="font-display text-xl font-semibold text-portrait-ink">Tanpa WaJadi</h3>
            </div>
            <ul class="space-y-4">
              <li v-for="(p, i) in problems" :key="i" class="flex gap-3 items-start stagger-item">
                <span class="mt-1 text-red-400 shrink-0"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg></span>
                <p class="text-sm text-portrait-iron leading-relaxed">{{ p }}</p>
              </li>
            </ul>
          </div>
          <!-- Solutions -->
          <div class="reveal-up bg-portrait-ink text-white rounded-card p-8 shadow-[0_12px_40px_rgba(8,48,76,0.3)] relative overflow-hidden">
            <div class="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/5"></div>
            <div class="flex items-center gap-3 mb-6 relative">
              <div class="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                <svg class="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
              </div>
              <h3 class="font-display text-xl font-semibold text-white">Dengan WaJadi</h3>
            </div>
            <ul class="space-y-4 relative">
              <li v-for="(s, i) in solutions" :key="i" class="flex gap-3 items-start stagger-item">
                <span class="mt-1 text-green-400 shrink-0"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg></span>
                <p class="text-sm text-white/85 leading-relaxed">{{ s }}</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ FEATURES ============ -->
    <section class="features-section py-24 px-6 bg-white/60">
      <div class="max-w-6xl mx-auto">
        <div class="text-center reveal-up max-w-2xl mx-auto">
          <p class="font-body text-[11px] font-semibold text-portrait-slate uppercase tracking-[0.16em]">Fitur Lengkap</p>
          <h2 class="mt-3 font-display text-4xl md:text-5xl font-bold tracking-[-0.03em] text-portrait-ink leading-tight">
            Semua yang Anda Butuhkan <br><span class="italic text-transparent bg-clip-text bg-gradient-to-r from-rainbow-magenta to-rainbow-orange">untuk Jualan</span>
          </h2>
          <p class="mt-4 text-lg text-portrait-iron">Satu platform, semua alat penjualan — dari katalog sampai pembayaran.</p>
        </div>

        <div class="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="(f, i) in features" :key="f.title"
            class="feature-card reveal-up bg-white rounded-card p-8 border border-portrait-mist/60 shadow-[0_1px_2px_rgba(0,0,0,0.02),0_3px_6px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_32px_rgba(8,48,76,0.1)] hover:-translate-y-1.5 transition-all duration-300"
            :style="{ transitionDelay: (i % 3) * 60 + 'ms' }">
            <div class="w-14 h-14 rounded-2xl flex items-center justify-center mb-5" :class="f.bg">
              <svg class="w-7 h-7" :class="f.color" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" :d="f.icon"/></svg>
            </div>
            <h3 class="font-display text-lg font-semibold text-portrait-ink">{{ f.title }}</h3>
            <p class="mt-2.5 text-sm text-portrait-iron leading-relaxed">{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ HOW IT WORKS ============ -->
    <section class="how-section py-24 px-6">
      <div class="max-w-5xl mx-auto">
        <div class="text-center reveal-up max-w-2xl mx-auto">
          <p class="font-body text-[11px] font-semibold text-portrait-slate uppercase tracking-[0.16em]">Cara Kerja</p>
          <h2 class="mt-3 font-display text-4xl md:text-5xl font-bold tracking-[-0.03em] text-portrait-ink leading-tight">
            Live dalam <span class="italic text-transparent bg-clip-text bg-gradient-to-r from-rainbow-orange to-rainbow-yellow">5 Menit</span>
          </h2>
        </div>

        <div class="mt-16 grid md:grid-cols-3 gap-10 relative">
          <div class="absolute top-10 left-[16%] right-[16%] hidden md:block h-0.5 bg-gradient-to-r from-pastel-sky via-pastel-mint to-pastel-peach"></div>
          <div v-for="(step, i) in steps" :key="step.title" class="reveal-up relative text-center">
            <div class="step-num mx-auto w-20 h-20 rounded-full bg-white border-2 border-portrait-mist flex items-center justify-center shadow-md relative z-10" :class="'step-num-' + (i + 1)">
              <span class="font-display text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-portrait-teal to-portrait-ink">{{ i + 1 }}</span>
            </div>
            <h3 class="mt-6 font-display text-lg font-semibold text-portrait-ink">{{ step.title }}</h3>
            <p class="mt-2 text-sm text-portrait-iron leading-relaxed max-w-xs mx-auto">{{ step.desc }}</p>
          </div>
        </div>

        <div class="reveal-up mt-14 text-center">
          <a href="/price" class="inline-flex items-center gap-2 px-8 py-4 font-display font-semibold text-white rounded-pill bg-portrait-ink hover:bg-portrait-teal transition-all duration-300 shadow-[0_8px_24px_rgba(8,48,76,0.25)] hover:-translate-y-0.5">
            Mulai Sekarang — Gratis
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
          </a>
        </div>
      </div>
    </section>

    <!-- ============ TESTIMONIALS ============ -->
    <section class="testi-section py-24 px-6 bg-portrait-canvas/60 border-y border-portrait-mist/40">
      <div class="max-w-6xl mx-auto">
        <div class="text-center reveal-up max-w-2xl mx-auto">
          <p class="font-body text-[11px] font-semibold text-portrait-slate uppercase tracking-[0.16em]">Testimoni</p>
          <h2 class="mt-3 font-display text-4xl md:text-5xl font-bold tracking-[-0.03em] text-portrait-ink leading-tight">
            Dipercaya <span class="italic text-transparent bg-clip-text bg-gradient-to-r from-rainbow-green to-rainbow-blue">Pemilik Toko</span>
          </h2>
        </div>

        <div class="mt-16 grid md:grid-cols-3 gap-6">
          <figure v-for="(t, i) in testimonials" :key="t.name"
            class="testi-card reveal-up bg-white rounded-card p-7 border border-portrait-mist/60 shadow-[0_1px_2px_rgba(0,0,0,0.02),0_3px_6px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(8,48,76,0.08)] transition-all duration-300 flex flex-col"
            :style="{ transitionDelay: (i % 3) * 80 + 'ms' }">
            <div class="flex gap-1 text-amber-400 mb-4">
              <svg v-for="s in 5" :key="s" class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.363-1.118l-2.8-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
            </div>
            <blockquote class="flex-1 text-sm text-portrait-body leading-relaxed">"{{ t.quote }}"</blockquote>
            <figcaption class="mt-6 flex items-center gap-3 pt-5 border-t border-portrait-mist/40">
              <div class="w-10 h-10 rounded-full flex items-center justify-center text-white font-display font-bold text-sm" :class="t.avatarBg">{{ t.initials }}</div>
              <div>
                <p class="font-display font-semibold text-sm text-portrait-ink">{{ t.name }}</p>
                <p class="text-xs text-portrait-slate">{{ t.role }}</p>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- ============ PRICING TEASER ============ -->
    <section class="pricing-teaser py-24 px-6">
      <div class="max-w-4xl mx-auto reveal-up">
        <div class="relative bg-gradient-to-br from-portrait-ink to-portrait-teal rounded-card overflow-hidden p-10 md:p-14 text-center shadow-[0_24px_60px_rgba(8,48,76,0.35)]">
          <div class="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-white/5"></div>
          <div class="absolute -bottom-24 -right-16 w-72 h-72 rounded-full bg-white/5"></div>
          <div class="relative">
            <p class="font-body text-[11px] font-semibold text-white/60 uppercase tracking-[0.16em]">Harga Mulai</p>
            <h2 class="mt-3 font-display text-3xl md:text-4xl font-bold text-white tracking-tight">Gratis untuk Memulai.<br>Tanpa Kartu Kredit.</h2>
            <p class="mt-4 text-white/70 max-w-md mx-auto">Coba semua fitur selama 14 hari. Upgrade kapan saja sesuai pertumbuhan toko Anda.</p>
            <div class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="/price" class="inline-flex items-center gap-2 px-8 py-4 font-display font-semibold text-portrait-ink bg-white rounded-pill hover:bg-portrait-canvas transition-all duration-300 shadow-lg hover:-translate-y-0.5">
                Lihat Harga
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
              </a>
              <a href="/contact" class="inline-flex items-center gap-2 px-8 py-4 font-display font-semibold text-white rounded-pill border border-white/25 hover:bg-white/10 transition-all duration-300">
                Konsultasi Gratis
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ FAQ ============ -->
    <section class="faq-section py-24 px-6 bg-white/50">
      <div class="max-w-3xl mx-auto">
        <div class="text-center reveal-up">
          <p class="font-body text-[11px] font-semibold text-portrait-slate uppercase tracking-[0.16em]">FAQ</p>
          <h2 class="mt-3 font-display text-4xl font-bold tracking-[-0.03em] text-portrait-ink">Pertanyaan Umum</h2>
        </div>

        <div class="mt-12 space-y-4">
          <div v-for="(faq, i) in faqs" :key="i" class="faq-item reveal-up bg-white rounded-card border border-portrait-mist/60 overflow-hidden">
            <button class="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left" @click="toggleFaq(i)">
              <span class="font-display font-semibold text-portrait-ink">{{ faq.q }}</span>
              <span class="faq-icon shrink-0 w-8 h-8 rounded-full bg-pastel-sky/50 flex items-center justify-center transition-transform duration-300" :class="openFaq === i ? 'rotate-45' : ''">
                <svg class="w-4 h-4 text-portrait-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
              </span>
            </button>
            <div class="faq-answer overflow-hidden transition-all duration-300" :style="openFaq === i ? 'max-height: 400px' : 'max-height: 0'">
              <p class="px-6 pb-5 text-sm text-portrait-iron leading-relaxed">{{ faq.a }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ FINAL CTA ============ -->
    <section class="final-cta py-24 px-6">
      <div class="max-w-3xl mx-auto text-center reveal-up">
        <h2 class="font-display text-4xl md:text-5xl font-bold tracking-[-0.03em] text-portrait-ink leading-tight">
          Siap Ubah Cara Anda <span class="italic text-transparent bg-clip-text bg-gradient-to-r from-rainbow-blue via-rainbow-magenta to-rainbow-red">Jualan Online?</span>
        </h2>
        <p class="mt-5 text-lg text-portrait-iron max-w-xl mx-auto">Bergabung dengan ratusan UMKM yang sudah otomatiskan penjualannya bersama WaJadi.</p>
        <div class="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="/price" class="group inline-flex items-center gap-2 px-9 py-4 font-display font-semibold text-white rounded-pill bg-portrait-ink hover:bg-portrait-teal transition-all duration-300 shadow-[0_8px_24px_rgba(8,48,76,0.25)] hover:-translate-y-0.5">
            Mulai Gratis Sekarang
            <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
          </a>
          <a href="/blog" class="inline-flex items-center gap-2 px-9 py-4 font-display font-semibold text-portrait-ink bg-white rounded-pill border border-portrait-mist hover:border-portrait-teal/40 transition-all duration-300">
            Baca Blog Kami
          </a>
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
  title: 'WaJadi — Platform AI Bot Jualan Online Tanpa Ribet',
  description: 'WaJadi adalah platform AI bot untuk jualan online — chat-based shopping, katalog produk, pembayaran & checkout otomatis. Ganti toko online ribet jadi chatbot pintar.',
  ogTitle: 'WaJadi — Platform AI Bot Jualan Online Tanpa Ribet',
  ogDescription: 'Chat-based shopping, katalog produk, pembayaran & checkout otomatis. Ganti toko online ribet jadi chatbot pintar.',
  ogType: 'website',
  ogUrl: 'https://wajadi.com',
  ogImage: 'https://wajadi.com/og-image.png',
  ogLocale: 'id_ID',
  twitterCard: 'summary_large_image',
  twitterTitle: 'WaJadi — Platform AI Bot Jualan Online Tanpa Ribet',
  twitterDescription: 'Chat-based shopping, katalog produk, pembayaran & checkout otomatis.',
})

// ===== Data =====
const stats = [
  { value: 5000, suffix: '+', label: 'Toko Aktif' },
  { value: 120, suffix: 'K', label: 'Pesanan / Bulan' },
  { value: 98, suffix: '%', label: 'Respon Otomatis' },
  { value: 240, suffix: '%', label: 'Rata-rata Kenaikan' },
]

const problems = [
  'Pelanggan bertanya berulang-ulang — tim Anda kewalahan jawab chat',
  'Katalog produk tersebar di Instagram, WA, dan marketplace',
  'Checkout manual: konfirmasi, cek transfer, update status — makan waktu',
  'Toko tutup jam 9 malam, pesanan hilang saat Anda tidur',
]

const solutions = [
  'AI bot menjawab pertanyaan pelanggan otomatis 24/7 dengan bahasa natural',
  'Semua produk dalam satu katalog digital yang bisa dibagikan sekali',
  'Checkout otomatis: QRIS & transfer terverifikasi tanpa campur tangan',
  'Bot tetap melayani dan mencatat pesanan walau Anda offline',
]

const features = [
  { title: 'AI Sales Bot', desc: 'Bot pintar yang menjawab pertanyaan, merekomendasikan produk, dan menutup penjualan seperti sales terbaik Anda — 24/7 tanpa capek.', icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z', bg: 'bg-pastel-sky/60', color: 'text-portrait-teal' },
  { title: 'Chat-Based Shopping', desc: 'Pelanggan belanja langsung dari chat — lihat katalog, pilih varian, dan checkout tanpa pindah aplikasi.', icon: 'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z', bg: 'bg-pastel-mint/60', color: 'text-portrait-teal' },
  { title: 'Katalog Produk', desc: 'Kelola produk, stok, varian, dan harga dari dashboard yang simpel. Update sekali, langsung live di semua channel.', icon: 'M4 6h16M4 10h16M4 14h10M4 18h7', bg: 'bg-pastel-peach/60', color: 'text-portrait-teal' },
  { title: 'Pembayaran Otomatis', desc: 'QRIS, transfer bank, dan e-wallet terverifikasi otomatis. Tidak perlu cek mutasi manual lagi.', icon: 'M3 10h18M7 15h2m4 0h4M5 21h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z', bg: 'bg-pastel-sky/60', color: 'text-portrait-teal' },
  { title: 'Integrasi Mudah', desc: 'Sambungkan ke WhatsApp, Telegram, Instagram, dan marketplace favorit Anda dalam beberapa klik.', icon: 'M13 10V3L4 14h7v7l9-11h-7z', bg: 'bg-pastel-mint/60', color: 'text-portrait-teal' },
  { title: 'Analitik Penjualan', desc: 'Pantau pesanan, pendapatan, dan produk terlaris secara real-time dari dashboard yang intuitif.', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', bg: 'bg-pastel-peach/60', color: 'text-portrait-teal' },
]

const steps = [
  { title: 'Daftar & Setup', desc: 'Buat akun gratis, beri nama toko, dan pilih channel yang ingin dihubungkan.' },
  { title: 'Upload Produk', desc: 'Tambah produk, foto, harga, dan stok. Atau impor otomatis dari katalog yang sudah ada.' },
  { title: 'Jualan Otomatis', desc: 'Bagikan link bot ke pelanggan. AI bot mulai melayani dan menjual untuk Anda.' },
]

const testimonials = [
  { name: 'Rina Wulandari', role: 'Pemilik Toko Fashion, Bandung', quote: 'Dulu saya jawab chat sampai jam 12 malam. Sekarang bot WaJadi yang balas, saya tinggal packing. Penjualan naik 3x lipat!', initials: 'RW', avatarBg: 'bg-gradient-to-br from-rainbow-magenta to-rainbow-red' },
  { name: 'Andi Pratama', role: 'Pemilik Kopi & Kue, Yogyakarta', quote: 'Checkout otomatisnya luar biasa. Pembayaran QRIS langsung terverifikasi, tidak ada lagi "kak sudah transfer belum?"', initials: 'AP', avatarBg: 'bg-gradient-to-br from-rainbow-blue to-rainbow-green' },
  { name: 'Sari Dewi', role: 'UMKM Skincare, Surabaya', quote: 'Setup cuma 10 menit. Katalog, harga, stok — semua rapi. Pelanggan suka karena bisa belanja langsung dari chat.', initials: 'SD', avatarBg: 'bg-gradient-to-br from-rainbow-orange to-rainbow-yellow' },
]

const faqs = [
  { q: 'Apakah WaJadi cocok untuk bisnis saya yang masih kecil?', a: 'Sangat cocok! WaJadi dirancang khusus untuk UMKM. Mulai gratis, tanpa biaya setup, dan Anda bisa upgrade kapan saja saat bisnis tumbuh.' },
  { q: 'Apakah saya perlu bisa coding?', a: 'Tidak sama sekali. Semua dilakukan lewat dashboard yang ramah pengguna — tambah produk, atur harga, dan hubungkan channel dalam hitungan klik.' },
  { q: 'Channel apa saja yang didukung?', a: 'WaJadi mendukung WhatsApp, Telegram, dan Instagram. Integrasi marketplace seperti Tokopedia dan Shopee sedang dalam pengembangan.' },
  { q: 'Bagaimana sistem pembayarannya?', a: 'Pelanggan membayar via QRIS, transfer bank, atau e-wallet. Sistem kami memverifikasi pembayaran otomatis sehingga pesanan langsung masuk tanpa konfirmasi manual.' },
  { q: 'Apakah ada biaya tersembunyi?', a: 'Tidak ada. Harga transparan di halaman Pricing, tanpa biaya tersembunyi. Anda hanya membayar sesuai paket yang dipilih.' },
  { q: 'Bisakah saya mencoba sebelum membayar?', a: 'Bisa! Semua paket berbayar punya masa uji coba 14 hari gratis, tanpa kartu kredit.' },
]

const openFaq = ref(null)
function toggleFaq(i) {
  openFaq.value = openFaq.value === i ? null : i
}

// ===== GSAP =====
gsap.registerPlugin(ScrollTrigger)

let ctx = null

onMounted(() => {
  ctx = gsap.context(() => {
    // --- Hero entrance timeline ---
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    heroTl
      .from('.hero-badge', { y: 24, opacity: 0, duration: 0.6 })
      .from('.hero-line', { y: 60, opacity: 0, duration: 0.8, stagger: 0.12 }, '-=0.3')
      .from('.hero-sub', { y: 30, opacity: 0, duration: 0.7 }, '-=0.5')
      .from('.hero-cta a', { y: 24, opacity: 0, duration: 0.6, stagger: 0.1 }, '-=0.4')
      .from('.hero-trust span', { y: 16, opacity: 0, duration: 0.5, stagger: 0.08 }, '-=0.3')
      .from('.hero-mockup', { y: 50, opacity: 0, scale: 0.94, duration: 1, ease: 'power2.out' }, '-=0.8')

    // --- Chat messages stagger (repeat typing feel) ---
    gsap.from('.chat-msg', {
      y: 18, opacity: 0, duration: 0.5, stagger: 0.35, delay: 1.2, ease: 'power2.out',
    })

    // --- Float badges ---
    gsap.to('.float-badge', {
      y: -12, duration: 2.4, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: 0.6,
    })

    // --- Marquee ---
    gsap.to('.marquee-track', {
      xPercent: -50, duration: 30, ease: 'none', repeat: -1,
    })

    // --- Parallax blobs ---
    gsap.to('.parallax-slow', {
      yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.5 },
    })
    gsap.to('.parallax-fast', {
      yPercent: -14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.5 },
    })

    // --- Counter stats ---
    gsap.utils.toArray('.counter').forEach((el) => {
      const target = Number(el.dataset.target)
      const obj = { val: 0 }
      gsap.to(obj, {
        val: target, duration: 2, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        onUpdate: () => { el.textContent = Math.floor(obj.val).toLocaleString('id-ID') },
      })
    })

    // --- Reveal up (sections) ---
    gsap.utils.toArray('.reveal-up').forEach((el) => {
      gsap.from(el, {
        y: 40, opacity: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      })
    })

    // --- Stagger items (problem/solution lists) ---
    gsap.utils.toArray('.stagger-item').forEach((el) => {
      gsap.from(el, {
        x: -20, opacity: 0, duration: 0.6, ease: 'power2.out',
        scrollTrigger: { trigger: el.closest('ul'), start: 'top 85%', once: true },
      })
    })

    // --- Step numbers pulse ---
    gsap.utils.toArray('.step-num').forEach((el, i) => {
      gsap.from(el, {
        scale: 0.4, opacity: 0, duration: 0.7, ease: 'back.out(1.7)', delay: i * 0.15,
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      })
    })

    // --- FAQ items ---
    gsap.utils.toArray('.faq-item').forEach((el, i) => {
      gsap.from(el, {
        y: 24, opacity: 0, duration: 0.5, delay: (i % 3) * 0.08,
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

<style scoped>
/* Typing dots */
.typing-dots { display: inline-flex; gap: 3px; }
.typing-dots span {
  width: 4px; height: 4px; border-radius: 50%; background: currentColor;
  animation: typingBounce 1.2s infinite;
}
.typing-dots span:nth-child(2) { animation-delay: 0.15s; }
.typing-dots span:nth-child(3) { animation-delay: 0.3s; }
@keyframes typingBounce {
  0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
  30% { transform: translateY(-4px); opacity: 1; }
}

/* Hero mockup mobile fallback */
@media (max-width: 1023px) {
  .hero-mockup { display: none; }
}
</style>
