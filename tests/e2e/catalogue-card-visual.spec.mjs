import { expect, test } from '@playwright/test';

for (const route of ['/', '/local/catalogo_publico/index.php']) {
    test('cards show a category and only populated public metadata on ' + route, async ({ page }) => {
        await page.goto(route);
        const showcase = page.locator('.local-catalogo-publico');
        await expect(showcase.locator('.local-catalogo-publico__card').first()).toBeVisible();
        await expect(showcase.locator('.local-catalogo-publico__card-category').first()).not.toBeEmpty();
        const search = showcase.locator('input[name="q"]');
        await search.fill('Comunicação e fluxos institucionais');
        await showcase.locator('button[type="submit"]').click();
        const card = showcase.locator('.local-catalogo-publico__card').filter({ hasText: 'Comunicação e fluxos institucionais' }).first();
        await expect(card).toBeVisible();
        await expect(card.locator('.local-catalogo-publico__card-metadata')).toBeVisible();
        await expect(card.locator('.local-catalogo-publico__card-metadata')).not.toContainText('Público-alvo');
        const metadata = card.locator('.local-catalogo-publico__card-metadata');
        await expect(metadata.locator('svg')).toHaveCount(3);
        await expect(metadata.locator('.local-catalogo-publico__card-metadata-label')).toHaveCount(2);
        await expect(metadata).not.toContainText(/Certificado:\s*(Sim|Não)/i);
        await expect(metadata).toContainText('Certificado');
        await expect(card.locator('.card-title a')).toHaveAttribute('href', /details\.php\?id=/);
        const mediaLink = card.locator('.local-catalogo-publico__card-media');
        await expect(mediaLink).toHaveAttribute('href', /details\.php\?id=/);
        await expect(mediaLink).toHaveAttribute('aria-label', /Comunicação e fluxos institucionais/);
        await expect(mediaLink.locator('img, .local-catalogo-publico__card-placeholder')).toHaveCount(1);
        await mediaLink.click();
        await expect(page).toHaveURL(/\/local\/catalogo_publico\/details\.php\?id=\d+$/);
    });
}
