import { expect, test } from '@playwright/test';

for (const width of [1280, 375, 320]) {
    test('favorite control remains in the card footer at ' + width + 'px', async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto('/');
        const showcase = page.locator('.local-catalogo-publico');
        const noMetadata = showcase.locator('.local-catalogo-publico__card').filter({ hasText: '[TESTE T04] Curso de validação 01' });
        await expect(noMetadata.locator('.local-catalogo-publico__card-footer .local-catalogo-publico__favorite')).toBeVisible();
        await showcase.locator('input[name=q]').fill('Comunicação e fluxos institucionais');
        await showcase.locator('button[type=submit]').click();
        const card = showcase.locator('.local-catalogo-publico__card').filter({ hasText: 'Comunicação e fluxos institucionais' }).first();
        const footer = card.locator('.local-catalogo-publico__card-footer');
        const metadata = footer.locator('.local-catalogo-publico__card-metadata');
        const heart = footer.locator('.local-catalogo-publico__favorite');
        await expect(metadata).toBeVisible();
        await expect(heart).toBeVisible();
        const boxes = await Promise.all([metadata.boundingBox(), heart.boundingBox(), footer.boundingBox()]);
        expect(boxes[1].x).toBeGreaterThanOrEqual(boxes[0].x + boxes[0].width - 1);
        expect(boxes[1].y).toBeGreaterThanOrEqual(boxes[2].y - 1);
        expect(boxes[1].y + boxes[1].height).toBeLessThanOrEqual(boxes[2].y + boxes[2].height + 1);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    });
}
