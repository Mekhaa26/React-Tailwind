import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // أو حسب طريقة تسطيب التايلوند عندك

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/React-Tailwind/', // 👈 ضف السطر ده باسم مشروعك الجديد بين 2 سلاش
})