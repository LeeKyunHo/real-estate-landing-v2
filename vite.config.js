import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import projectPages from './build/projectPages.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), projectPages()],
})
