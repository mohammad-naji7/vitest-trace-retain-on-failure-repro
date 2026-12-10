import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: [{ browser: 'chromium' }],
      trace: (process.env.TRACE as 'off' | 'retain-on-failure') ?? 'retain-on-failure',
    },
  },
})
