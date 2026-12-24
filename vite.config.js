import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  // Relative paths, so the build also works in a subfolder such as GitHub Pages
  base: './',
  plugins: [react()],
  test: { environment: 'jsdom' },
})
