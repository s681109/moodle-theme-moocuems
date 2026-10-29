import { expect, test } from '@playwright/test';

test('public catalogue works in Boost when session theme switching is enabled', async ({ page }) => {
    await page.goto('/local/catalogo_publico/index.php?theme=boost');
    const boost = await page.locator('link[rel="stylesheet"]').evaluateAll(links =>
        links.some(link => /\/theme\/styles\.php\/boost\//.test(link.href)));
    test.skip(!boost, 'A troca de tema por URL não está disponível nesta sessão; Boost não foi comprovadamente ativado.');
    const showcase = page.locator('.local-catalogo-publico');
    const search = showcase.getByRole('searchbox', { name: 'Buscar cursos' });
    await search.fill('achadoresumosingular');
    await search.press('Enter');
    await showcase.getByRole('link', { name: '[TESTE T04] Curso de validação 15' }).click();
    const details = page.locator('.local-catalogo-publico__details');
    await expect(details).toContainText('achadoresumosingular');
    await expect(details.getByRole('link', { name: 'Acessar curso' })).toBeVisible();
    expect(await page.locator('link[rel="stylesheet"]').evaluateAll(links =>
        links.some(link => /\/theme\/styles\.php\/boost\//.test(link.href)))).toBe(true);
});
