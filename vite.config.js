import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Kita mendaftarkan plugin React dan Tailwind agar Vite memproses keduanya secara otomatis
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})