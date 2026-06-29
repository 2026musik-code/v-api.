import { serve } from '@hono/node-server'
import app from './app.ts'
import dotenv from 'dotenv'

dotenv.config()

// Mock Cloudflare KV untuk keperluan local preview di AI Studio
const mockKV = {
    get: async (key: string) => {
        if (key === 'NVIDIA_API_KEY') {
            return process.env.NVIDIA_API_KEY || null;
        }
        return null;
    },
    put: async (key: string, value: string) => {
        if (key === 'NVIDIA_API_KEY') {
            process.env.NVIDIA_API_KEY = value;
        }
    }
}

const port = 3000
console.log(`Menjalankan server Node.js preview di http://localhost:${port}`)

serve({
  fetch: (req) => {
      // Inject mock KV ke environment Hono
      return app.fetch(req, { AI_CONFIG: mockKV })
  },
  port,
  hostname: '0.0.0.0'
})
