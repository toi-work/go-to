import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { host, port, review } from './server.js'

function installReview(server) {
  server.middlewares.use(review)
}

const local = { host, port, strictPort: true, cors: false }

export default defineConfig({
  plugins: [
    vue(),
    {
      name: 'go-to-review',
      configureServer: installReview,
      configurePreviewServer: installReview,
    },
  ],
  server: local,
  preview: local,
})
