import { defineConfig, devices } from '@playwright/test';

/**
 * A real-browser smoke test against a real production build — complements
 * (doesn't replace) the framework's Vitest unit tests. `webServer` builds
 * and serves this exact app itself, so `npx playwright test` is a
 * self-contained, one-shot "does the actual shipped output work" check, the
 * same thing this repo's own development has repeatedly verified by hand
 * this project (real build → real server → real requests) rather than
 * trusting typecheck alone.
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  retries: 0,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    // --ignore-lock keeps the server in the foreground when a coding agent runs
    // this; Astro would otherwise start it in the background and exit.
    command: 'npm run build && npm run preview -- --host 127.0.0.1 --port 4173 --ignore-lock',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
