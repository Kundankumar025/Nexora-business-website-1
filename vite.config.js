import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // For GitHub Pages project repositories, change this to '/YOUR-REPO-NAME/'
  // Example: base: '/nexora-business-website/',
  base: '/',
})
