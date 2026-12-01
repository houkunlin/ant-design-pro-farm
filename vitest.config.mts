import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  // 与 farm.config.ts 的 compilation.define 保持一致
  define: {
    SYSTEM_CONTEXT_PATH: JSON.stringify(process.env.SYSTEM_CONTEXT_PATH ?? ''),
  },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    clearMocks: true,
  },
});
