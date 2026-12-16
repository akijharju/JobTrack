import { cwd } from 'node:process'
import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const demoFile = (name) => (
  fileURLToPath(new URL(`./src/demo/${name}`, import.meta.url))
)

export default defineConfig(({ command, mode }) => {
  const config = {
    plugins: [react()],
  }

  // The static demo swaps two modules; normal builds never load demo code.
  if (mode === 'demo') {
    return {
      ...config,
      // GitHub Pages serves the demo under the repository name.
      base: '/JobTrack/',
      resolve: {
        alias: [
          { find: /^\.\/App\.jsx$/, replacement: demoFile('DemoApp.jsx') },
          { find: /^\.\/api$/, replacement: demoFile('demoApi.js') },
        ],
      },
      // A separate folder keeps the demo out of the production build.
      build: { outDir: 'dist-demo' },
    }
  }

  // Production files use relative API paths and do not need a proxy target.
  if (command === 'build') {
    return config
  }

  // Read only the development proxy settings from the frontend environment.
  const env = loadEnv(mode, cwd(), 'API_')

  if (!env.API_PROXY_TARGET) {
    throw new Error('Set API_PROXY_TARGET in frontend/.env.')
  }

  return {
    ...config,
    server: {
      port: 5173,
      strictPort: true,

      // Forward API requests while the browser keeps using the same origin.
      proxy: {
        '/api': {
          target: env.API_PROXY_TARGET,
        },
      },
    },
  }
})