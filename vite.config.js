import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://github.com/zhexinzheng0426/hw01-coffee.git/
export default defineConfig({
  plugins: [react()],
  base: "/hw01-coffee/",
})
