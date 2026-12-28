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
      title: 'Adnan Al Rakka · Software Developer',
      meta: [
        { name: 'description', content: 'Adnan Al Rakka, software developer in Lebanon. I build the payments, permissions, live chat and AI assistants inside other companies’ products.' },
        { name: 'theme-color', content: '#000000' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'Adnan Al Rakka · Software Developer' },
        { property: 'og:description', content: 'I build the systems businesses run on.' },
        { property: 'og:url', content: 'https://adnanrakka.com/' },
        { property: 'og:image', content: 'https://adnanrakka.com/og.jpg' },
        { name: 'twitter:card', content: 'summary_large_image' }
      ],
      link: [
        { rel: 'icon', sizes: '32x32', href: `${baseURL}favicon.ico?v=3` },
        { rel: 'icon', type: 'image/svg+xml', href: `${baseURL}favicon.svg?v=3` },
        { rel: 'apple-touch-icon', href: `${baseURL}apple-touch-icon.png?v=3` },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500;600&display=swap' }
      ]
    }
  },
  modules: [],
})
