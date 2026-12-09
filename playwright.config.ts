import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import dotenv from 'dotenv';
import path from 'path';

//Hva er behovet for å ha .env.tests her? Denne gjør at vi må kjøre appen lokalt for at vi skal kunne kjøre på aktive endringer vi har gjort i koden.
// override: true slik at .env.tests (bl.a. NODE_ENV=production) vinner over eventuelle
// allerede satte miljøvariabler i CI (Playwright-imaget setter NODE_ENV=development).
// Uten dette kjører serveren i dev-modus og forsøker å importere vite, som er fjernet av `pnpm deploy --prod`.
dotenv.config({ path: path.resolve(process.cwd(), '.env.tests'), override: true });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
    timeout: 30_000,
    testDir: './tests',
    /* Run tests in files in parallel */
    fullyParallel: true,
    /* Fail the build on CI if you accidentally left test.only in the source code. */
    forbidOnly: !!process.env.CI,
    /* Retry on CI only */
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 4 : undefined,
    /* Reporter to use. See https://playwright.dev/docs/test-reporters */
    reporter: 'list',
    /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
    use: {
        /* Base URL to use in actions like `await page.goto('/')`. */
        // baseURL: 'http://127.0.0.1:3000',

        /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
        trace: 'on-first-retry',
        screenshot: 'on-first-failure',
        // Skrur av animasjoner i Aksel, slik at testene som åpner utfyllingsmodalen mange ganger ikke blir trege
        contextOptions: { reducedMotion: 'reduce' },
    },

    /* Configure projects for major browsers */
    projects: [
        {
            name: 'Google Chrome',
            use: { ...devices['Desktop Chrome'] },
        },
        {
            name: 'Safari',
            use: { ...devices['Desktop Safari'] },
        },
        {
            name: 'Firefox',
            use: { ...devices['Desktop Firefox'] },
        },
        // ponytail: mobil kjører bare antall-dager-testene; utvid testMatch når flere flyter skal dekkes på mobil.
        {
            name: 'Mobil Safari',
            use: { ...devices['iPhone 15'] },
            testMatch: /antall-dager/,
        },
        {
            name: 'Mobil Chrome',
            use: { ...devices['Pixel 7'] },
            testMatch: /antall-dager/,
        },
    ],

    /* Run your local dev server before starting the tests */
    webServer: {
        command: 'pnpm run start',
        url: 'http://localhost:3050/tiltakspenger/meldekort/demo',
        reuseExistingServer: !process.env.CI,
        // Uten terminal (CI) starter pnpm ≥ 11.27 scriptet i en egen prosessgruppe og videresender signaler dit.
        // Playwrights standard SIGKILL treffer da bare pnpm, mens serveren overlever, holder stdout åpen og
        // gjør at testkjøringen aldri avslutter. SIGTERM blir videresendt av pnpm og stopper serveren pent.
        gracefulShutdown: { signal: 'SIGTERM', timeout: 10_000 },
    },
});
