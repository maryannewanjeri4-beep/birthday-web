import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: "/birthday-web/",
  devtools: {
    apply: 'serve',
  },
  plugins: [react(), tailwindcss()],
})
