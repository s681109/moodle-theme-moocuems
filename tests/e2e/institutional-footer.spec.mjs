import { expect, test } from '@playwright/test';

for (const width of [1280, 768, 600, 375]) {
    test('institutional and Moodle footers are available at ' + width + 'px', async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto('/');
        const footer = page.locator('.theme-moocuems-footer');
        await expect(footer).toBeVisible();
        await expect(footer.locator('img')).toBeVisible();
        await expect(footer.locator('nav')).toHaveCount(3);
        await expect(footer.locator('nav h2').first()).toHaveCSS('font-weight', '400');
        await expect(footer.locator('nav h2').first()).toHaveCSS('text-transform', 'uppercase');
        await expect(page.locator('#page-footer [data-action="footer-popover"]')).toBeAttached();
        const boxes = await footer.locator('.theme-moocuems-footer__grid > *').evaluateAll(elements => elements.map(element => {
            const rect = element.getBoundingClientRect();
            return { top: rect.top, left: rect.left, right: rect.right };
        }));
        if (width === 1280) {
            expect(Math.max(...boxes.map(box => box.top)) - Math.min(...boxes.map(box => box.top))).toBeLessThan(2);
        } else if (width === 375) {
            expect(boxes[1].top).toBeGreaterThan(boxes[0].top);
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
        const backToTop = footer.getByRole('link', { name: 'Voltar ao topo' });
        if (await backToTop.count()) {
            await expect(backToTop.locator('i, svg')).toHaveCount(1);
            await expect(backToTop).toHaveCSS('border-radius', '50%');
            await expect(backToTop).toHaveAttribute('title', 'Voltar ao topo');
            const rightMargin = await backToTop.evaluate(el => innerWidth - el.getBoundingClientRect().right);
            expect(rightMargin).toBeGreaterThanOrEqual(width < 576 ? 16 : 90);
            expect(rightMargin).toBeLessThanOrEqual(width < 576 ? 26 : 100);
            await backToTop.scrollIntoViewIfNeeded();
            await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
            const help = page.locator('#page-footer [data-action="footer-popover"]');
            if (await help.isVisible()) {
                const a = await backToTop.boundingBox();
                const b = await help.boundingBox();
                expect(a.x + a.width + 8).toBeLessThanOrEqual(b.x);
            }
            await backToTop.focus();
            await expect(backToTop).toBeFocused();
            await page.keyboard.press('Enter');
            await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(2);
        }
        await page.goto('/local/catalogo_publico/index.php');
        const catalogBackToTop = page.locator('.theme-moocuems-footer__top');
        if (await catalogBackToTop.count()) {
            await expect(catalogBackToTop).toHaveAttribute('href', '#top');
        }
    });
}
