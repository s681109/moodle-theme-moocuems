import { expect, test } from '@playwright/test';

test('the catalogue page displays one title and the home retains its heading', async ({ page }) => {
    await page.goto('/local/catalogo_publico/index.php');
    await expect(page.getByRole('heading', { name: 'Catálogo de cursos', exact: true })).toHaveCount(1);
    await expect(page.locator('.local-catalogo-publico')).toBeVisible();
    await page.goto('/');
    await expect(page.locator('.local-catalogo-publico').getByRole('heading', { level: 2 })).toBeVisible();
});
