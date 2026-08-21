// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@pinia/colada-nuxt',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    'nuxt-og-image',
  ],
  nitro: {
    preset: 'node-server'
  },
  ssr: true,

  css: [],

  app: {
    head: {
      htmlAttrs: { lang: 'id' },
      style: [
        { innerHTML: 'html { scroll-padding-top: 96px; }' },
      ],
      title: 'WaJadi — Platform AI Bot Jualan Online Tanpa Ribet',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
        { name: 'description', content: 'WaJadi adalah platform AI bot untuk jualan online — chat-based shopping, katalog produk, pembayaran & checkout otomatis. Ganti toko online ribet jadi chatbot pintar.' },
        { name: 'author', content: 'WaJadi' },
        { name: 'theme-color', content: '#f7f7f7' },
        // Open Graph
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'WaJadi' },
        { property: 'og:title', content: 'WaJadi — Platform AI Bot Jualan Online Tanpa Ribet' },
        { property: 'og:description', content: 'Chat-based shopping, katalog produk, pembayaran & checkout otomatis. Ganti toko online ribet jadi chatbot pintar.' },
        { property: 'og:url', content: 'https://wajadi.com' },
        { property: 'og:image', content: 'https://wajadi.com/og-image.png' },
        { property: 'og:locale', content: 'id_ID' },
        // Twitter
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'WaJadi — Platform AI Bot Jualan Online Tanpa Ribet' },
        { name: 'twitter:description', content: 'Chat-based shopping, katalog produk, pembayaran & checkout otomatis. Ganti toko online ribet jadi chatbot pintar.' },
        { name: 'twitter:image', content: 'https://wajadi.com/og-image.png' },
      ],
      link: [
        { rel: 'canonical', href: 'https://wajadi.com' },
        { rel: 'icon', type: 'image/png', href: '/icon.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=DM+Sans:wght@300;400;500&display=swap' },
      ],
    },
  },

  // ===== Sitemap (dinamis via @nuxtjs/sitemap) =====
  site: {
    url: 'https://wajadi.com',
    name: 'WaJadi',
    description: 'Platform AI bot untuk jualan online — chat-based shopping, katalog produk, pembayaran & checkout otomatis.',
    defaultLocale: 'id',
  },
  sitemap: {
    enabled: true,
    autoI18n: false,
    exclude: [],
  },
  robots: {
    enabled: true,
    // Allow indexing of pages; only block API internals
    disallow: ['/api/'],
  },
})
