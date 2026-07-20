import os from 'node:os'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

function cpuSnapshot() {
  return os.cpus().reduce((total, cpu) => {
    const ticks = Object.values(cpu.times).reduce((sum, value) => sum + value, 0)
    return { idle: total.idle + cpu.times.idle, total: total.total + ticks }
  }, { idle: 0, total: 0 })
}

function systemStatsPlugin(): Plugin {
  let previous = cpuSnapshot()

  return {
    name: 'local-system-stats',
    configureServer(server) {
      server.middlewares.use('/api/system-stats', (_request, response) => {
        const current = cpuSnapshot()
        const totalDelta = current.total - previous.total
        const idleDelta = current.idle - previous.idle
        previous = current
        const cpu = totalDelta ? Math.round((1 - idleDelta / totalDelta) * 100) : 0
        const memory = Math.round(((os.totalmem() - os.freemem()) / os.totalmem()) * 100)

        response.setHeader('Content-Type', 'application/json')
        response.setHeader('Cache-Control', 'no-store')
        response.end(JSON.stringify({ cpu, memory, memoryUsed: os.totalmem() - os.freemem(), memoryTotal: os.totalmem() }))
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), systemStatsPlugin()],
})
