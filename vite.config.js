import {svelte} from '@sveltejs/vite-plugin-svelte'
import {defineConfig} from 'vite'
import {wuchale} from 'wuchale/vite'

export default defineConfig({
    build: {
        sourcemap: true,
    },
    plugins: [wuchale(), svelte()],
})
