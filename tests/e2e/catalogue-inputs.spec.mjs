import { expect, test } from '@playwright/test';

test('invalid filters and negative pages do not expose errors or break the catalogue', async ({ page }) => {
    await page.goto('/local/catalogo_publico/index.php?category=999999999&level=invalidot08&page=-3');
    const showcase = page.locator('.local-catalogo-publico');
    await expect(showcase.locator('.card-title').first()).toBeVisible();
    await expect(showcase.getByRole('combobox', { name: 'Categoria' })).toHaveValue('');
    await expect(showcase.getByRole('combobox', { name: 'Nível' })).toHaveValue('');
    await expect(page.locator('body')).not.toContainText(/exception|stack trace|debug info/i);
});

test('search treats SQL wildcard characters as literal input', async ({ page }) => {
    await page.goto('/local/catalogo_publico/index.php');
    const showcase = page.locator('.local-catalogo-publico');
    await showcase.getByRole('searchbox', { name: 'Buscar cursos' }).fill('validadorpaginacao%_');
    await showcase.getByRole('button', { name: 'Filtrar' }).click();
    await expect(showcase.getByRole('status')).toBeVisible();
    await expect(showcase.locator('.card-title')).toHaveCount(0);
});

test('nonexistent course has a generic 404', async ({ page }) => {
    const response = await page.goto('/local/catalogo_publico/details.php?id=999999999');
    expect(response.status()).toBe(404);
    await expect(page.getByRole('heading', { name: 'Curso não encontrado' }).first()).toBeVisible();
});
