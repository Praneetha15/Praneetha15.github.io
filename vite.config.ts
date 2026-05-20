import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base URL is '/' for username.github.io repos, or '/repo-name/' for project pages.
// Set via the VITE_BASE_URL env var in CI — defaults to '/' for local dev.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_URL ?? '/',
});
