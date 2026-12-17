import { defineConfig, mergeConfig } from 'vite'
import baseConfig from './vite.config.js'

const ORIGINAL_ENTRY = '/src/main.jsx'
const OPTIMIZED_ENTRY = '/src/optimized/main.jsx'

// Uses the existing index.html but starts the optimized app. index.html on disk
// is not changed, so `npm run dev` and `npm run build` still run the original.
const optimizedEntry = {
  name: 'agriconnect-optimized-entry',
  transformIndexHtml: {
    order: 'pre',
    handler(html) {
      if (html.includes(OPTIMIZED_ENTRY)) return html
      if (!html.includes(ORIGINAL_ENTRY)) {
        throw new Error(`index.html does not load ${ORIGINAL_ENTRY}`)
      }
      return html.replace(ORIGINAL_ENTRY, OPTIMIZED_ENTRY)
    },
  },
}

export default mergeConfig(
  baseConfig,
  defineConfig({
    plugins: [optimizedEntry],
    build: {
      outDir: 'dist/optimized',
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              // React and the router rarely change. In their own file they stay
              // in the browser cache when only AgriConnect code is redeployed.
              {
                name: 'react-vendor',
                test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/,
              },
            ],
          },
        },
      },
    },
  }),
)
