import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 👇 CHANGE this to match your GitHub repo name
export default defineConfig({
  plugins: [react()],
  base: '/Vishnirman/', // <-- 👈 important
})
