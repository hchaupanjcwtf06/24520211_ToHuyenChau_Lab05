import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({plugins:[tailwindcss(),react()],server:{proxy:{'/api':'http://127.0.0.1:3004'}},test:{environment:'node',include:['tests/**/*.test.{js,jsx}'],restoreMocks:true,fileParallelism:false,testTimeout:20000,hookTimeout:30000}});
