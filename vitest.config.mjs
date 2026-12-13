import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

// Mismo alias '@' que usa la app, para que los imports '@/lib/...' funcionen en los tests.
export default defineConfig({
    resolve: {
        alias: { '@': fileURLToPath(new URL('./src/', import.meta.url)) },
    },
})
