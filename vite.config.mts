import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { tamaguiPlugin } from '@tamagui/vite-plugin'
import path from 'path'

/**
 * RECLAIM MAIN_MESH CONFIGURATION (V3.2_TEST_ALIGNMENT)
 * Fixes: 
 * 1. Enables TSX Test Files (simulation runner).
 * 2. Sets Environment to 'jsdom' for React Component rendering.
 */
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [
          'react-native-reanimated/plugin',
        ],
      },
    }),
    tamaguiPlugin({
      config: './src/tamagui.config.ts',
      components: ['tamagui'],
    }),
  ],
  resolve: {
    alias: {
      // 1. Deep Bridges (Specifics)
      'react-native/Libraries/Renderer/shims/ReactNative': path.resolve(__dirname, './src/infra/shims/universal-bridge.js'),
      'react-native/Libraries/Renderer/shims/ReactFabric': path.resolve(__dirname, './src/infra/shims/universal-bridge.js'),
      'react-native/Libraries/ReactNative/ReactFabricPublicInstance/ReactFabricPublicInstance': path.resolve(__dirname, './src/infra/shims/universal-bridge.js'),
      
      // 2. Generic Bridge (Fallbacks)
      'react-native': 'react-native-web',
    },
    extensions: ['.web.js', '.web.ts', '.web.tsx', '.js', '.jsx', '.ts', '.tsx'],
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        '.js': 'tsx',
      },
      resolveExtensions: ['.web.js', '.web.ts', '.web.tsx', '.js', '.jsx', '.ts', '.tsx'],
    },
  },
  server: {
    watch: { usePolling: true, interval: 100 },
    host: true,
    strictPort: true,
  },
  test: {
    // [FIX] Use JSDOM to support React Component Rendering
    environment: 'jsdom', 
    globals: true,
    // [FIX] Include .tsx files for Kinetic Simulation
    include: ['src/__tests__/**/*.test.{ts,tsx}'], 
    poolOptions: {
      threads: {
        singleThread: true
      }
    },
    setupFiles: []
  },
})
