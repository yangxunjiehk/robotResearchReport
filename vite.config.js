import { defineConfig } from 'vite'
import { resolve } from 'path'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
  root: '.',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        chapter1: resolve(__dirname, 'pages/chapter1.html'),
        chapter2: resolve(__dirname, 'pages/chapter2.html'),
        chapter3: resolve(__dirname, 'pages/chapter3.html'),
        chapter4: resolve(__dirname, 'pages/chapter4.html'),
        chapter5: resolve(__dirname, 'pages/chapter5.html'),
        chapter6: resolve(__dirname, 'pages/chapter6.html'),
        dashboard: resolve(__dirname, 'pages/dashboard.html'),
      },
    },
    outDir: 'dist',
  },
  server: {
    port: 5174,
    open: true,
    allowedHosts: ['robotresearchreport.toycloudhk.online'],
  },
})
