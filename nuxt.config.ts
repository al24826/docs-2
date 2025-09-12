export default defineNuxtConfig({
  site: {
    name: 'Crypstocks AI Docs',
  },
  colorMode: {
    preference: 'dark',
  },
  app: {
    head: {
      viewport: 'width=device-width,initial-scale=1',
      title: 'Crypstocks AI Docs',
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
        { rel: 'icon', href: '/favicon-32x32.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Empowering the crypto ecosystem with specialized AI intelligence (Luna AI) and the MVP utility token.' },
        { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' },
        { property: 'og:site_name', content: `Crypstocks AI Docs` },
        { property: 'og:type', content: `website` },
        { property: 'og:description', content: 'Empowering the crypto ecosystem with specialized AI intelligence (Luna AI) and the MVP utility token.' },
        { property: 'og:url', content: 'https://docs.crypstocks.ai/' },
        { property: 'og:image', content: 'https://docs.crypstocks.ai/og.webp' },
        { name: 'robots', content: 'follow, index' },
        { name: 'keywords', content: 'crypstocks, MVP, crypto, belajar crypto, AI belajar crypto' },
      ],
    },
  },
})