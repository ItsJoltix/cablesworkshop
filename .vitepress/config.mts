import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Cables In Space Workshop",
  description: "This workshop is made by lecturer Jelle Michiels as part of the course Web Topics Advanced",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Workshop', link: '/workshop/intro' },
    ],

    sidebar: [
      {
        text: 'Workshop',
        items: [
          { text: 'Introductie', link: '/workshop/intro' },
          { text: 'Stap 1: Opzetten', link: '/workshop/stap1' },
          { text: 'Stap 2: Background', link: '/workshop/stap2' },
          { text: 'Stap 3: Planeet', link: '/workshop/stap3' },
          { text: 'Stap 4: Ring', link: '/workshop/stap4' },
          { text: 'Stap 5: Sidebar', link: '/workshop/stap5' },
          { text: 'Stap 6: Ruimteschip ', link: '/workshop/stap6' },
          { text: 'Stap 7: Exporteren', link: '/workshop/stap7' },
          { text: 'Stap 8: Extra', link: '/workshop/stap8' },
        ]
      }
    ],

    socialLinks: [
      { icon: { svg: '<img src="/images/cables_logo.png" alt="Cables Logo" style="margin-right: 15px; margin-left: 15px" />' }, link: 'https://cables.gl' },
      { icon: { svg: '<img src="/images/powerpoint.png" alt="pwp download Logo" style="margin-left: 15px;" />' }, link: '/cables_theorie.pptx' }
    ],

    footer: {
      message: 'Web Topics Advanced - Cables In Space Workshop',
      copyright: 'Copyright © 2024 - present by Jelle Michiels',
    },
  }
})
