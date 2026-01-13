import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://82.112.238.89:5000',
        changeOrigin: true,
        secure: false
      }
    }
  }
})
