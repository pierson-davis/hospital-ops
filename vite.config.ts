import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The base path is '/hospital-ops/' only for the GitHub Pages demo build
// (GITHUB_PAGES is set in the Pages deploy workflow). Local dev and any other
// static host serve from the root.
export default defineConfig({
  base: process.env.GITHUB_PAGES ? '/hospital-ops/' : '/',
  plugins: [react(), tailwindcss()],
  server: { port: 5174 },
})
