import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false });

test('a real topics course exposes a public outline alongside its summary', async ({ page }) => {
    await page.goto('/local/catalogo_publico/index.php');
    const showcase = page.locator('.local-catalogo-publico');
    await showcase.locator('input[name="q"]').fill('Comunicação e fluxos institucionais');
    await showcase.locator('button[type="submit"]').click();
    await showcase.getByRole('link', { name: 'Comunicação e fluxos institucionais', exact: true }).click();
    const detail = page.locator('.local-catalogo-publico__details');
    await expect(detail.getByRole('heading', { name: 'Sobre o curso' })).toBeVisible();
    const outline = detail.locator('.local-catalogo-publico__syllabus');
    await expect(outline.getByRole('heading', { name: 'Ementa' })).toBeVisible();
    await expect(outline.locator('h3').first()).toBeVisible();
    await expect(outline.locator('a, img, video, audio, iframe, object, embed')).toHaveCount(0);
});
