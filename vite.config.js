import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react({
    babel: {
      compact: false
    }
  })],
  esbuild: {
    minify: false,
    legalComments: "none"
  },
  server: {
    watch: {
      usePolling: true,
      interval: 500,
      ignored: ['**/vite.config.js'],
    },
  },
  optimizeDeps: {
    exclude: ['src/components/icons/icons.jsx']
  }
})
