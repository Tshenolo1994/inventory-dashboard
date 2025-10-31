import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Split Material-UI into its own chunk
          'mui-core': [
            '@mui/material',
            '@mui/system',
            '@mui/utils',
            '@emotion/react',
            '@emotion/styled'
          ],
          // Split Material-UI icons
          'mui-icons': ['@mui/icons-material'],
          // Split React and related libraries
          'react-vendor': ['react', 'react-dom', 'react/jsx-runtime'],
        }
      }
    },
    // Increase the warning limit if needed (optional)
    chunkSizeWarningLimit: 600,
    // Enable source maps for production debugging (optional)
    sourcemap: false,
  }
})
