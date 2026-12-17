import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    setupFiles: [],
    // use tsconfig paths
    // TypeScript support is provided by ts-node
  }
})