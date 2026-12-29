export default defineNuxtConfig({
  compatibilityDate: '2025-02-09',
  css: [
    'bootstrap/dist/css/bootstrap.min.css',
    '~/public/assets/scss/main.scss',
  ],
  app: {
    baseURL: '/portfolio/',
    head: {
      link: [
        { rel: 'stylesheet', href: '/assets/fonts/font-awesome/css/font-awesome.min.css' }
      ]
    }
  },
  // routeRules: {
  //   '/home': { static: false }
  // },
  devtools: { enabled: true },
  modules: ['@nuxt/image'],
  runtimeConfig: {
    public: {
      emailjsServiceId: process.env.NUXT_PUBLIC_EMAILJS_SERVICE_ID,
      emailjsTemplateId: process.env.NUXT_PUBLIC_EMAILJS_TEMPLATE_ID,
      emailjsPublicKey: process.env.NUXT_PUBLIC_EMAILJS_PUBLIC_KEY
    }
  },
  nitro: {
    devProxy: {
      '/api/emailjs': {
        target: 'https://api.emailjs.com',
        changeOrigin: true,
        rewrite: (path: string) => path.replace(/^\/api\/emailjs/, '')
      } as any
    },
    prerender: {
      crawlLinks: true,
      failOnError: false
    }
  }
});