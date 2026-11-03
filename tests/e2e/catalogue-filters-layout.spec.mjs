import { expect, test } from '@playwright/test';

for (const width of [1280, 1024, 801]) {
    test('active filters stay in one row on desktop at ' + width + 'px', async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto('/?q=validadorpaginacao');
        const filters = page.locator('.local-catalogo-publico__filters');
        const controls = filters.locator('input:not([type="hidden"]), select, button, a.btn-link');
        expect(await controls.count()).toBe(5);
        const rects = await controls.evaluateAll(elements => elements.map(element => {
            const rect = element.getBoundingClientRect();
            return { top: rect.top, bottom: rect.bottom, left: rect.left, right: rect.right };
        }));
        expect(Math.max(...rects.map(rect => rect.top)) - Math.min(...rects.map(rect => rect.top))).toBeLessThan(5);
        for (let index = 1; index < rects.length; index++) {
            expect(rects[index].left).toBeGreaterThanOrEqual(rects[index - 1].right);
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
        await filters.getByRole('link', { name: 'Limpar filtros' }).click();
        await expect(filters.getByRole('link', { name: 'Limpar filtros' })).toHaveCount(0);
        await expect(filters.getByRole('button', { name: 'Filtrar' })).toBeVisible();
    });
}
