import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false });

for (const route of ['/', '/local/catalogo_publico/index.php']) {
    test('configured level is consistent from catalogue to details at ' + route, async ({ page }) => {
        await page.goto(route);
        const showcase = page.locator('.local-catalogo-publico');
        const level = showcase.getByRole('combobox', { name: 'Nível' });
        await level.selectOption({ label: 'Básico' });
        await showcase.getByRole('button', { name: 'Filtrar' }).click();
        await expect(level.locator('option:checked')).toHaveText('Básico');
        await expect(showcase.locator('.card-title a').first()).toBeVisible();
        await showcase.locator('.card-title a').first().click();
        await expect(page.locator('.local-catalogo-publico__metadata').filter({ hasText: 'Nível' })).toContainText('Básico');
        await page.goBack();
        await showcase.getByRole('link', { name: 'Limpar filtros' }).click();
        expect(new URL(page.url()).searchParams.has('level')).toBe(false);
    });
}
