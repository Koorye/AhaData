import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const page = (path: string) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  plugins: [vue()],
  // Relative assets keep the build portable: it runs from /, /AhaData/ or a
  // custom domain without a rebuild.
  base: './',
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: {
    host: '127.0.0.1',
    port: 5180,
    strictPort: false,
  },
  build: {
    target: 'es2022',
    rollupOptions: {
      input: {
        home: page('./index.html'),
        research: page('./research.html'),
        member: page('./member.html'),
        partners: page('./partners.html'),
        hardware: page('./hardware/ego-capture.html'),
      },
    },
  },
})
