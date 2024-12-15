import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Cables In Space Workshop",
  description: "This workshop is made by lecturere Jelle Michiels as part of the course Web Topics Advanced",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Workshop', link: '/workshop/intro' }
    ],

    sidebar: [
      {
        text: 'Workshop',
        items: [
          { text: 'Introductie', link: '/workshop/intro' },
          { text: 'Stap 1', link: '/workshop/stap1' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
})
