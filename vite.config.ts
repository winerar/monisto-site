import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Site lives at the domain root (monisto.app), so base is "/".
 * In the browser the app runs on Preact (same hooks and JSX, ~10× lighter than React); the prerender and tests use React.
 */
const preact = {
  react: 'preact/compat',
  'react-dom/client': 'preact/compat/client',
  'react-dom': 'preact/compat',
  'react/jsx-runtime': 'preact/jsx-runtime',
}

export default defineConfig(({ command, isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  resolve: { alias: command === 'build' && !isSsrBuild ? preact : {} },
  test: { environment: 'node', include: ['src/**/*.test.{ts,tsx}'] },
}))
