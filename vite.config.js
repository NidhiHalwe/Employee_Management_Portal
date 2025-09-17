import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/Employee_Management_Portal/', 
  plugins: [react()],
})
