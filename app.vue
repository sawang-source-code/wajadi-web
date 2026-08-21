<template>
  <div class="min-h-screen bg-dialog-fog font-body text-dialog-midnight antialiased tracking-tightneg">
    <!-- ===== MOBILE HAMBURGER (floating) ===== -->
    <button
      ref="hamburger"
      class="md:hidden fixed top-4 right-4 z-50 w-11 h-11 flex items-center justify-center rounded-full bg-dialog-snow border border-dialog-ash/30 shadow-subtle-2 transition-all duration-200"
      @click="toggleMenu"
      :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
      :class="menuOpen ? 'rotate-90 scale-95' : ''"
    >
      <div class="w-5 h-4 flex flex-col justify-between">
        <span class="block h-0.5 w-5 bg-dialog-carbon rounded-full transition-all duration-300 origin-center" :class="menuOpen ? 'translate-y-[7px] rotate-45' : ''"></span>
        <span class="block h-0.5 w-5 bg-dialog-carbon rounded-full transition-all duration-300" :class="menuOpen ? 'opacity-0 scale-x-0' : ''"></span>
        <span class="block h-0.5 w-5 bg-dialog-carbon rounded-full transition-all duration-300 origin-center" :class="menuOpen ? '-translate-y-[7px] -rotate-45' : ''"></span>
      </div>
    </button>

    <!-- ===== DESKTOP NAV — floating white pill ===== -->
    <header class="hidden md:block sticky top-4 z-50 px-4">
      <div class="max-w-page mx-auto">
        <nav class="flex items-center justify-between bg-dialog-snow/90 backdrop-blur-xl border border-dialog-ash/20 rounded-overlay px-5 py-3 shadow-subtle-2">
          <!-- Logo -->
          <NuxtLink to="/" class="flex items-center gap-2.5 group">
            <span class="w-8 h-8 rounded-lg bg-dialog-carbon flex items-center justify-center text-dialog-snow text-sm font-semibold font-display transition-transform group-hover:scale-105">W</span>
            <span class="font-display text-[17px] font-medium tracking-tightneg text-dialog-carbon">WaJadi</span>
          </NuxtLink>

          <!-- Links -->
          <div class="flex items-center gap-1">
            <NuxtLink
              v-for="item in navItems"
              :key="item.to"
              :to="item.to"
              class="px-4 py-2 rounded-pill text-sm font-medium transition-colors duration-200"
              :class="isActive(item.to) ? 'text-dialog-carbon bg-dialog-fog' : 'text-dialog-stone hover:text-dialog-carbon hover:bg-dialog-fog/60'"
            >
              {{ item.label }}
            </NuxtLink>
          </div>

          <!-- CTA -->
          <NuxtLink to="/price" class="px-5 py-2.5 rounded-pill bg-dialog-tangerine text-dialog-carbon text-sm font-semibold hover:bg-[#f7a065] transition-all duration-200 shadow-subtle-2 hover:-translate-y-px">
            Book Demo
          </NuxtLink>
        </nav>
      </div>
    </header>

    <!-- Mobile Menu Overlay -->
    <div
      class="fixed inset-0 bg-dialog-carbon/20 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300"
      :class="menuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'"
      @click="closeMenu"
    />

    <!-- Mobile Slide-in Menu Panel -->
    <div
      ref="menuPanel"
      class="fixed top-0 right-0 h-full w-72 bg-dialog-snow z-50 shadow-2xl border-l border-dialog-ash/30 flex flex-col md:hidden transition-transform duration-300 ease-in-out will-change-transform"
      :class="menuOpen ? 'translate-x-0' : 'translate-x-full'"
    >
      <div class="flex items-center justify-between px-6 pt-6 pb-4 border-b border-dialog-ash/20">
        <span class="font-display font-medium text-dialog-carbon">WaJadi</span>
        <button @click="closeMenu" class="w-9 h-9 flex items-center justify-center rounded-full hover:bg-dialog-fog transition-colors" aria-label="Close menu">
          <svg class="w-5 h-5 text-dialog-carbon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>
      <nav class="flex-1 px-4 py-6 space-y-1">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          @click="closeMenu"
          class="flex items-center px-4 py-3 rounded-pill transition-all duration-200"
          :class="isActive(item.to) ? 'bg-dialog-carbon text-dialog-snow' : 'text-dialog-carbon font-medium hover:bg-dialog-fog'"
        >
          {{ item.label }}
        </NuxtLink>
        <NuxtLink to="/price" @click="closeMenu" class="flex items-center justify-center px-4 py-3 mt-2 rounded-pill bg-dialog-tangerine text-dialog-carbon font-semibold">
          Book Demo
        </NuxtLink>
      </nav>
      <div class="px-6 py-5 border-t border-dialog-ash/20">
        <p class="text-xs text-dialog-pebble">WaJadi · AI Bot Jualan Online</p>
      </div>
    </div>

    <!-- Page Content -->
    <NuxtPage />

    <!-- ===== FOOTER — minimal neutral ===== -->
    <footer class="bg-dialog-snow border-t border-dialog-ash/20 mt-10">
      <div class="max-w-page mx-auto px-6 py-14">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div class="col-span-2 md:col-span-1">
            <div class="flex items-center gap-2.5">
              <span class="w-8 h-8 rounded-lg bg-dialog-carbon flex items-center justify-center text-dialog-snow text-sm font-semibold font-display">W</span>
              <span class="font-display text-lg font-medium text-dialog-carbon">WaJadi</span>
            </div>
            <p class="mt-4 text-sm text-dialog-stone leading-relaxed max-w-[240px]">AI bot jualan online. Chat-based shopping, katalog digital, dan checkout otomatis — tanpa coding.</p>
          </div>
          <div>
            <h4 class="font-medium text-sm text-dialog-carbon mb-4">Produk</h4>
            <ul class="space-y-2.5">
              <li><NuxtLink to="/price" class="text-sm text-dialog-stone hover:text-dialog-carbon transition-colors">Harga</NuxtLink></li>
              <li><NuxtLink to="/price" class="text-sm text-dialog-stone hover:text-dialog-carbon transition-colors">Fitur</NuxtLink></li>
              <li><NuxtLink to="/price" class="text-sm text-dialog-stone hover:text-dialog-carbon transition-colors">Paket Pro</NuxtLink></li>
              <li><NuxtLink to="/price" class="text-sm text-dialog-stone hover:text-dialog-carbon transition-colors">Paket Business</NuxtLink></li>
            </ul>
          </div>
          <div>
            <h4 class="font-medium text-sm text-dialog-carbon mb-4">Perusahaan</h4>
            <ul class="space-y-2.5">
              <li><NuxtLink to="/about" class="text-sm text-dialog-stone hover:text-dialog-carbon transition-colors">Tentang</NuxtLink></li>
              <li><NuxtLink to="/blog" class="text-sm text-dialog-stone hover:text-dialog-carbon transition-colors">Blog</NuxtLink></li>
              <li><NuxtLink to="/contact" class="text-sm text-dialog-stone hover:text-dialog-carbon transition-colors">Kontak</NuxtLink></li>
            </ul>
          </div>
          <div>
            <h4 class="font-medium text-sm text-dialog-carbon mb-4">Sumber Daya</h4>
            <ul class="space-y-2.5">
              <li><NuxtLink to="/blog" class="text-sm text-dialog-stone hover:text-dialog-carbon transition-colors">Panduan Jualan</NuxtLink></li>
              <li><NuxtLink to="/blog" class="text-sm text-dialog-stone hover:text-dialog-carbon transition-colors">Tips UMKM</NuxtLink></li>
              <li><NuxtLink to="/contact" class="text-sm text-dialog-stone hover:text-dialog-carbon transition-colors">Dukungan</NuxtLink></li>
            </ul>
          </div>
        </div>
        <div class="mt-12 pt-6 border-t border-dialog-ash/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p class="text-xs text-dialog-pebble">© {{ new Date().getFullYear() }} WaJadi. Semua hak dilindungi.</p>
          <div class="flex gap-6">
            <NuxtLink to="/contact" class="text-xs text-dialog-pebble hover:text-dialog-stone transition-colors">Privasi</NuxtLink>
            <NuxtLink to="/contact" class="text-xs text-dialog-pebble hover:text-dialog-stone transition-colors">Syarat</NuxtLink>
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

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/price', label: 'Harga' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'Tentang' },
  { to: '/contact', label: 'Kontak' },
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

watch(menuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

watch(() => route.fullPath, () => closeMenu())
</script>
