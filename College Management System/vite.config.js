import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  server: {
    port: 3000,
    strictPort: true,
    // Frontend calls /api/... and Vite forwards it to the Express server
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
})
