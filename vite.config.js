import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  // Relative asset paths, so the build also works under /react-demo-1/ on GitHub Pages
  base: './',
  plugins: [react()],
})
