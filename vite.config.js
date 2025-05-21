
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import sri from 'vite-plugin-html-sri'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), sri()],
})
