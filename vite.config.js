import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base: './' makes every built asset path RELATIVE, so the site works
// correctly whether it's hosted at the domain root (Vercel/Netlify) or in
// a subfolder like username.github.io/repo-name/ (GitHub Pages) — no need
// to hardcode your repo name here.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
