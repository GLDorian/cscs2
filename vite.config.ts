import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // 修改这里：使用你的仓库名作为绝对路径，前后都要有斜杠
  base: '/cscs2/', 
})