import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'masked-icon.svg'],
      manifest: {
        name: 'HealthNet Management System',
        short_name: 'HealthNet',
        description: 'Patient-Sovereign Healthcare Network',
        theme_color: '#f8fafc',
        background_color: '#f8fafc',
        display: 'standalone',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      }
    })
  ],
  server: {
    proxy: {
      '/api/v1/vault': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
      '/api/doctor': {
        target: 'http://127.0.0.1:5001',
        changeOrigin: true,
      },
      '/api/ai': {
        target: 'http://127.0.0.1:5001',
        changeOrigin: true,
      },
      '/api/governance': {
        target: 'http://127.0.0.1:8004',
        changeOrigin: true,
      },
      // Fallback for other generic module 3 API calls (like /api/nfc, etc.)
      '/api': {
        target: 'http://127.0.0.1:5001',
        changeOrigin: true,
      }
    }
  }
})
