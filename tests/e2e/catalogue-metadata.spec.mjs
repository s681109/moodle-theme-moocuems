import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false });
test.skip(!process.env.CATALOGO_TEST_LEVEL, 'Requer mapeamento temporário; use executar-teste-nivel.cjs.');

for (const route of ['/', '/local/catalogo_publico/index.php']) {
    test('mapped level filters public courses on ' + route, async ({ page }) => {
        await page.goto(route);
        const showcase = page.locator('.local-catalogo-publico');
        const level = showcase.locator('select[name="level"]');
        await expect(level.locator('option', { hasText: 'Básico' })).toHaveCount(1);
        await level.selectOption({ label: 'Básico' });
        await showcase.locator('button[type="submit"]').click();
        expect(new URL(page.url()).searchParams.get('level')).toBeTruthy();
        await expect(level.locator('option:checked')).toHaveText('Básico');
        await expect(showcase.locator('.card-title')).not.toHaveCount(0);
        await showcase.locator('.card-title a').first().click();
        const metadata = page.locator('.local-catalogo-publico__metadata');
        await expect(metadata.filter({ has: page.getByText('Nível', { exact: true }) })).toContainText('Básico');
        await page.goBack();
        await showcase.getByRole('link', { name: 'Limpar filtros' }).click();
        expect(new URL(page.url()).searchParams.has('level')).toBe(false);
    });
}
