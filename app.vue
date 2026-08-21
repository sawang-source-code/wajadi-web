<template>
  <div class="min-h-screen bg-portrait-canvas font-body text-portrait-body">
    <!-- ===== MOBILE FLOATING HAMBURGER (tombol melayang, tanpa header) ===== -->
    <button
      ref="hamburger"
      class="md:hidden fixed top-5 right-5 z-50 w-11 h-11 flex items-center justify-center rounded-full bg-white/90 backdrop-blur-xl border border-portrait-mist/70 shadow-[0_2px_8px_rgba(0,0,0,0.08),0_8px_24px_rgba(0,0,0,0.06)] hover:shadow-lg transition-all duration-200"
      @click="toggleMenu"
      :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
      :class="menuOpen ? 'rotate-90 scale-95' : ''"
    >
      <div class="w-5 h-4 flex flex-col justify-between">
        <span class="block h-0.5 w-5 bg-portrait-ink rounded-full transition-all duration-300 origin-center" :class="menuOpen ? 'translate-y-[7px] rotate-45' : ''"></span>
        <span class="block h-0.5 w-5 bg-portrait-ink rounded-full transition-all duration-300" :class="menuOpen ? 'opacity-0 scale-x-0' : ''"></span>
        <span class="block h-0.5 w-5 bg-portrait-ink rounded-full transition-all duration-300 origin-center" :class="menuOpen ? '-translate-y-[7px] -rotate-45' : ''"></span>
      </div>
    </button>

    <!-- ===== DESKTOP NAVBAR (pill di tengah) ===== -->
    <nav class="hidden md:flex sticky top-4 z-50 justify-center px-4 pointer-events-none">
      <div class="inline-flex items-center gap-1 bg-white/85 backdrop-blur-xl border border-portrait-mist/80 rounded-pill p-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_2px_8px_rgba(0,0,0,0.04)] pointer-events-auto">
        <NuxtLink to="/" class="px-5 py-2 rounded-pill font-display font-semibold text-base tracking-tight transition-all duration-200"
          :class="isActive('/') ? 'bg-portrait-ink text-white shadow-sm' : 'text-portrait-ink hover:bg-portrait-mist/40'">
          Home
        </NuxtLink>
        <span class="w-px h-5 bg-portrait-ash mx-1"></span>
        <NuxtLink v-for="item in menuItems" :key="item.to" :to="item.to"
          class="px-5 py-2 rounded-pill text-sm font-medium transition-all duration-200"
          :class="isActive(item.to) ? 'bg-portrait-ink text-white shadow-sm' : 'text-portrait-slate hover:bg-portrait-mist/40 hover:text-portrait-ink'">
          {{ item.label }}
        </NuxtLink>
      </div>
    </nav>

    <!-- Mobile Slide-in Menu Overlay (v-show, CSS opacity transition) -->
    <div
      class="fixed inset-0 bg-portrait-ink/20 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300"
      :class="menuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'"
      @click="closeMenu"
    />

    <!-- Mobile Slide-in Menu Panel (v-show = selalu di DOM, CSS transform animasi 2 arah) -->
    <div
      ref="menuPanel"
      class="fixed top-0 right-0 h-full w-72 bg-white z-50 shadow-2xl border-l border-portrait-mist/60 flex flex-col md:hidden transition-transform duration-300 ease-in-out will-change-transform"
      :class="menuOpen ? 'translate-x-0' : 'translate-x-full'"
    >
      <!-- Menu Header -->
      <div class="flex items-center justify-between px-6 pt-6 pb-4 border-b border-portrait-mist/60">
        <span class="font-display font-semibold text-portrait-ink">WaJadi</span>
        <button @click="closeMenu" class="w-9 h-9 flex items-center justify-center rounded-full hover:bg-portrait-mist/30 transition-colors" aria-label="Close menu">
          <svg class="w-5 h-5 text-portrait-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>

      <!-- Menu Links -->
      <nav class="flex-1 px-4 py-6 space-y-1">
        <NuxtLink
          v-for="item in allMenuItems"
          :key="item.to"
          :to="item.to"
          @click="closeMenu"
          class="flex items-center px-4 py-3 rounded-pill transition-all duration-200"
          :class="isActive(item.to) ? 'bg-portrait-ink text-white shadow-sm' : 'text-portrait-ink font-medium hover:bg-pastel-sky/30'"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <!-- Menu Footer -->
      <div class="px-6 py-5 border-t border-portrait-mist/60">
        <p class="text-xs text-portrait-slate">WaJadi • AI Bot Jualan Online</p>
      </div>
    </div>

    <!-- Page Content -->
    <NuxtPage />

    <!-- ===== FOOTER ===== -->
    <footer class="bg-portrait-ink text-white mt-10">
      <div class="max-w-6xl mx-auto px-6 py-16">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-10">
          <!-- Brand -->
          <div class="md:col-span-1">
            <div class="flex items-center gap-2.5">
              <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-portrait-teal to-rainbow-blue flex items-center justify-center text-white font-display font-bold">W</div>
              <span class="font-display text-lg font-bold text-white">WaJadi</span>
            </div>
            <p class="mt-4 text-sm text-white/60 leading-relaxed">Platform AI bot untuk jualan online. Chat-based shopping, katalog digital, dan checkout otomatis — tanpa coding.</p>
            <div class="mt-5 flex gap-3">
              <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram" class="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook" class="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="https://t.me/wajadi" target="_blank" rel="noopener" aria-label="Telegram" class="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
              </a>
            </div>
          </div>

          <!-- Product -->
          <div>
            <h4 class="font-display font-semibold text-sm text-white uppercase tracking-wider mb-4">Produk</h4>
            <ul class="space-y-2.5">
              <li><NuxtLink to="/price" class="text-sm text-white/60 hover:text-white transition-colors">Fitur</NuxtLink></li>
              <li><NuxtLink to="/price" class="text-sm text-white/60 hover:text-white transition-colors">Harga</NuxtLink></li>
              <li><NuxtLink to="/price" class="text-sm text-white/60 hover:text-white transition-colors">Paket Pro</NuxtLink></li>
              <li><NuxtLink to="/price" class="text-sm text-white/60 hover:text-white transition-colors">Paket Business</NuxtLink></li>
            </ul>
          </div>

          <!-- Company -->
          <div>
            <h4 class="font-display font-semibold text-sm text-white uppercase tracking-wider mb-4">Perusahaan</h4>
            <ul class="space-y-2.5">
              <li><NuxtLink to="/about" class="text-sm text-white/60 hover:text-white transition-colors">Tentang Kami</NuxtLink></li>
              <li><NuxtLink to="/blog" class="text-sm text-white/60 hover:text-white transition-colors">Blog</NuxtLink></li>
              <li><NuxtLink to="/contact" class="text-sm text-white/60 hover:text-white transition-colors">Kontak</NuxtLink></li>
            </ul>
          </div>

          <!-- Resources -->
          <div>
            <h4 class="font-display font-semibold text-sm text-white uppercase tracking-wider mb-4">Sumber Daya</h4>
            <ul class="space-y-2.5">
              <li><NuxtLink to="/blog" class="text-sm text-white/60 hover:text-white transition-colors">Panduan Jualan</NuxtLink></li>
              <li><NuxtLink to="/blog" class="text-sm text-white/60 hover:text-white transition-colors">Tips UMKM</NuxtLink></li>
              <li><NuxtLink to="/contact" class="text-sm text-white/60 hover:text-white transition-colors">Dukungan</NuxtLink></li>
            </ul>
          </div>
        </div>

        <div class="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p class="text-xs text-white/40">© {{ new Date().getFullYear() }} WaJadi. Semua hak dilindungi.</p>
          <div class="flex gap-6">
            <NuxtLink to="/contact" class="text-xs text-white/40 hover:text-white/70 transition-colors">Privasi</NuxtLink>
            <NuxtLink to="/contact" class="text-xs text-white/40 hover:text-white/70 transition-colors">Syarat</NuxtLink>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const menuOpen = ref(false)

const menuItems = [
  { to: '/price', label: 'Harga', icon: '💰' },
  { to: '/blog', label: 'Blog', icon: '📝' },
  { to: '/about', label: 'Tentang', icon: '👤' },
  { to: '/contact', label: 'Kontak', icon: '✉️' },
]

const allMenuItems = [
  { to: '/', label: 'Home', icon: '🏠' },
  ...menuItems,
]

function isActive(path) {
  return route.path === path
}

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

function closeMenu() {
  menuOpen.value = false
}

// Lock body scroll while menu open
watch(menuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

// Close on Escape
watch(() => route.fullPath, () => closeMenu())
</script>