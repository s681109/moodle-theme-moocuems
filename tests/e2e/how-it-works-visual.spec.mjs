import { expect, test } from '@playwright/test';

for (const width of [1280, 375, 320]) {
    test('how-it-works panel and numbered cards at ' + width + 'px', async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto('/');
        const section = page.locator('#como-funciona');
        const cards = section.locator('ol > li');
        await expect(cards).toHaveCount(4);
        const signup = cards.first().locator('.theme-moocuems-how-it-works__action');
        if (await signup.count()) {
            await expect(signup).toHaveAttribute('href', /\/login\/signup\.php$/);
            await expect(signup).toBeVisible();
            await expect(signup).toHaveCSS('background-color', 'rgb(164, 70, 63)');
        }
        await expect(section.locator('.container-xl')).toHaveCSS('background-color', 'rgb(18, 63, 57)');
        await expect(section.locator('h2')).toHaveCSS('background-color', 'rgb(40, 100, 92)');
        await expect(section.locator('h2')).toHaveCSS('border-radius', '999px');
        expect(await cards.first().evaluate(el => getComputedStyle(el, '::before').content)).toContain('counter');
        const rects = await cards.evaluateAll(els => els.map(el => {
            const rect = el.getBoundingClientRect();
            return { top: rect.top, left: rect.left, right: rect.right };
        }));
        if (width >= 1280) {
            expect(Math.max(...rects.map(rect => rect.top)) - Math.min(...rects.map(rect => rect.top))).toBeLessThan(2);
        } else {
            expect(rects[1].top).toBeGreaterThan(rects[0].top);
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    });
}
