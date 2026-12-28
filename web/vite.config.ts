import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss(), react()],
  server: {
    // Local dev: proxy /api to the Express contact API (client/).
    proxy: { '/api': 'http://localhost:5000' },
  },
})
