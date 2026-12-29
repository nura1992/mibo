import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    cors: true,
    // @ts-ignore - allow E2B preview host
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
  }
})
