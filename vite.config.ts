import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'

export default defineConfig({
  resolve: { tsconfigPaths: true },
  server: { host: true, allowedHosts: ['.ngrok-free.app'] },
  plugins: [nitro(), tailwindcss(), tanstackStart(), viteReact()],
})
