import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    host: '0.0.0.0',
    allowedHosts: ["5173-ip899ia551kpgxlia3urf-7a06d870.manusvm.computer", "5174-ip899ia551kpgxlia3urf-7a06d870.manusvm.computer", "5174-ixnjw7c6kich4vk7lbh7w-0554c186.manusvm.computer"]
  }
})
