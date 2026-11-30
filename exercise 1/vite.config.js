import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/api': 'http://127.0.0.1:3002' } },
  test: { environment: 'node', include: ['tests/**/*.test.{js,jsx}'], restoreMocks: true, fileParallelism: false, testTimeout: 20000, hookTimeout: 30000 },
});
