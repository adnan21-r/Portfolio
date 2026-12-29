// https://nuxt.com/docs/api/configuration/nuxt-config
const baseURL = process.env.NUXT_APP_BASE_URL || '/'

export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  future: {
    compatibilityVersion: 4,
  },
  css: ['~/assets/css/main.css'],
  app: {
    baseURL,
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Adnan Al Rakka · Full-Stack Developer',
      meta: [
        { name: 'description', content: 'Adnan Al Rakka, full-stack developer in Lebanon. I build online stores, payments and the systems companies run on. Open to full-time roles and freelance projects.' },
        { name: 'theme-color', content: '#0a0a0b' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'Adnan Al Rakka · Full-Stack Developer' },
        { property: 'og:description', content: 'I build online stores, payments and the systems companies run on.' },
        { property: 'og:url', content: 'https://adnanrakka.com/' },
        { property: 'og:image', content: 'https://adnanrakka.com/og.jpg' },
        { name: 'twitter:card', content: 'summary_large_image' }
      ],
      link: [
        { rel: 'icon', sizes: '32x32', href: `${baseURL}favicon.ico?v=4` },
        { rel: 'icon', type: 'image/svg+xml', href: `${baseURL}favicon.svg?v=4` },
        { rel: 'apple-touch-icon', href: `${baseURL}apple-touch-icon.png?v=4` },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600&display=swap' }
      ]
    }
  },
  modules: [],
})
