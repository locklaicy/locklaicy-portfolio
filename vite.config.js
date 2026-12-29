import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
  base: './',
  build: {
    rolldownOptions: {
      input: {
        index: './index.html',
        projects: './projects.html',
        contact: './contact.html',
        artworks: './artworks.html',
        videos: './videos.html',
        others: './others.html',
      },
    },
  },
})