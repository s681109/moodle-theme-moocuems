import { expect, test } from '@playwright/test';

test('visitors are asked to log in before saving a course', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: 'Meus favoritos', exact: true })).toHaveCount(0);
    const link = page.locator('.local-catalogo-publico__favorite-login').first();
    await expect(link).toBeVisible();
    await expect(link).toHaveAccessibleName(/Entre para salvar/);
    await link.click();
    await expect(page).toHaveURL(/\/login\/index\.php/);
});

test('signed-in favorites can be added, listed and removed', async ({ page }) => {
    test.skip(!process.env.CATALOGO_USER || !process.env.CATALOGO_PASSWORD, 'Requires a temporary account.');
    await page.goto('/login/index.php');
    await page.locator('#username').fill(process.env.CATALOGO_USER);
    await page.locator('#password').fill(process.env.CATALOGO_PASSWORD);
    await page.locator('#loginbtn').click();
    for (let count = 0; count < 5; count++) {
        const consent = page.getByRole('button', { name: /^Eu concordo com/ });
        if (!await consent.isVisible()) break;
        await consent.click();
    }
    await page.goto('/');
    await expect(page.locator('nav').getByRole('link', { name: 'Meus favoritos', exact: true })).toBeVisible();
    await expect(page.locator('.local-catalogo-publico').getByRole('link', { name: 'Meus favoritos', exact: true })).toHaveCount(0);
    await page.goto('/local/catalogo_publico/index.php');
    await expect(page.getByRole('menuitem', { name: 'Meus favoritos', exact: true })).toBeVisible();
    await page.setViewportSize({ width: 375, height: 800 });
    await page.locator('[data-target="theme_boost-drawers-primary"][data-action="toggle"]').click();
    await expect(page.locator('#theme_boost-drawers-primary').getByText('Meus favoritos', { exact: true })).toBeVisible();
    await page.goto('/');
    await expect(page.locator('nav').getByRole('link', { name: 'Meus favoritos', exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
    await page.setViewportSize({ width: 1280, height: 800 });
    const card = page.locator('.local-catalogo-publico__card').filter({ hasText: '[TESTE T04] Curso de validação 01' });
    const button = card.locator('button.local-catalogo-publico__favorite');
    await expect(button).toHaveAttribute('aria-pressed', 'false');
    const id = await card.locator('input[name=id]').inputValue();
    const rejected = await page.request.post('/local/catalogo_publico/favorite.php', { form: { id, action: 'add' } });
    expect(rejected.status()).toBeGreaterThanOrEqual(400);
    await page.reload();
    await expect(button).toHaveAttribute('aria-pressed', 'false');
    await button.click();
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await page.getByRole('link', { name: 'Meus favoritos', exact: true }).click();
    await expect(page).toHaveURL(/favorites\.php/);
    const saved = page.locator('.local-catalogo-publico__card').filter({ hasText: '[TESTE T04] Curso de validação 01' });
    await expect(saved).toBeVisible();
    await saved.locator('button.local-catalogo-publico__favorite').click();
    await expect(saved).toHaveCount(0);
    await expect(page.getByText('Nenhum curso favorito encontrado')).toBeVisible();
});
