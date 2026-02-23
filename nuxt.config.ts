// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: true },
  modules: ['@nuxt/content', '@nuxt/ui-pro', 'nuxt-llms'],
  future: {
    compatibilityVersion: 4
  },
  css: ['~/assets/css/main.css'],
  llms: {
    domain: 'http://localhost:3003',
    title: 'Nuxt LLMs',
    description: 'A Nuxt module for integrating LLMs',
    sections: [
      {
        title: 'Section 1',
        description: 'Section 1 Description',
        contentCollection: 'test',
        links: [
          {
            title: 'Link 1',
            description: 'Link 1 Description',
            href: '/link-1',
          },
          {
            title: 'Link 2',
            description: 'Link 2 Description',
            href: '/link-2',
          },
        ],
      },
    ],
  }
})