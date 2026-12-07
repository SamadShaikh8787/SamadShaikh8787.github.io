import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages (user site repo SamadShaikh8787.github.io) ke liye root base
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
