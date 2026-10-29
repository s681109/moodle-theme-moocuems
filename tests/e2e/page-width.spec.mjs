import { expect, test } from '@playwright/test';

for (const width of [375, 1024, 1440]) {
    test(`page content stays within the homepage width at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto('/');
        const homeWidth = await page.locator('#catalogo').evaluate(el => el.getBoundingClientRect().width);
        await page.goto('/local/catalogo_publico/index.php');
        const main = page.locator('#page.drawers .main-inner');
        await expect(main).toBeVisible();
        const pageWidth = await main.evaluate(el => el.getBoundingClientRect().width);
        expect(pageWidth).toBeLessThanOrEqual(homeWidth + 1);
        if (width === 1440) {
            expect(pageWidth).toBeCloseTo(homeWidth, 0);
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    });
}
