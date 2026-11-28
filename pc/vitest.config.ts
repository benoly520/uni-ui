import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';
import plain from 'plain/vite';

export default defineConfig({
  plugins: [
    plain({ include: /src\/plain\/.*\.(tsx|ts)$/, rpc: false }),
    vue(),
  ],
  esbuild: { jsx: 'automatic' },
  test: {
    environment: 'jsdom',
    include: ['test/**/*.test.ts'],
    setupFiles: ['test/setup.ts'],
    pool: 'forks',
    maxWorkers: 1,
    minWorkers: 1,
  },
});
