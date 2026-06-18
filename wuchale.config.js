// @ts-check
import {adapter as svelte} from '@wuchale/svelte'
import {defineConfig, gemini} from 'wuchale'

export default defineConfig({
    locales: ['en', 'ar'],
    logLevel: 'warn',
    adapters: {
        main: svelte({loader: 'svelte'}),
    },
    ai: gemini({
        batchSize: 50,
        parallel: 1, // Reduced to respect free tier rate limit (5 req/min)
    }),
})
