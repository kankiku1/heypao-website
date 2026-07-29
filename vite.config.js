import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/heypao-website/',
  build: { outDir: 'docs' },
  plugins: [react()],
  server: { port: 5173, open: true },
})