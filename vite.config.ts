import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { blog } from './blog.mjs';
export default defineConfig({ plugins: [react(), blog()], base: '/', build: { outDir: 'docs' } });
