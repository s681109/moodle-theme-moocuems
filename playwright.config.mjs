import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: './tests/e2e',
    use: {
        baseURL: process.env.MOODLE_BASE_URL ?? 'http://moodle-teste.local',
        headless: true,
    },
    reporter: 'list',
});
