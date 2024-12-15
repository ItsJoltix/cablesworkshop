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
          { text: 'Stap 1', link: '/workshop/stap1' },
          { text: 'Stap 2', link: '/workshop/stap2' },
          { text: 'Stap 3', link: '/workshop/stap3' },
          { text: 'Stap 4', link: '/workshop/stap4' },
          { text: 'Stap 5', link: '/workshop/stap5' },
          { text: 'Stap 6', link: '/workshop/stap6' },
          { text: 'Stap 7', link: '/workshop/stap7' },
          { text: 'Stap 8', link: '/workshop/stap8' },
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
})
