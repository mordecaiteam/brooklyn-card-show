import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  build: {
    assetsInlineLimit: 0,
    // The SSR build only feeds scripts/prerender.mjs and is deleted afterwards.
    rollupOptions: isSsrBuild ? {
      input: {
        'entry-server': 'src/entry-server.jsx',
        'seo-data': 'src/data/seo.js',
        'business-data': 'src/data/business.js',
      },
    } : undefined,
  },
}))
