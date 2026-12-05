import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import seoPrerender from 'vite-plugin-seo-prerender'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    seoPrerender({
      routes: ['/'],
      renderAfterTime: 5000, // Framer Motion + AOS animations ke liye wait
    }),
  ],
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          animations: ['framer-motion', 'aos'],
        },
      },
    },
  },
  server: {
    port: 3000,
    open: true,
  },
})
