import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false });

for (const route of ['/', '/local/catalogo_publico/index.php']) {
    test(`catalogue filters work without JavaScript on ${route}`, async ({ page }) => {
        await page.goto(route);
        const showcase = page.locator('.local-catalogo-publico');
        const category = showcase.locator('select[name="category"]');
        await expect(category.locator('option', { hasText: 'Formação inicial / Ambientação virtual' })).toHaveCount(1);

        const parentId = await category.locator('option').filter({ hasText: /^Formação inicial$/ }).getAttribute('value');
        await category.selectOption({ label: 'Formação inicial' });
        await showcase.locator('button[type="submit"]').click();
        await expect(showcase.locator('.card-title', { hasText: 'Jornada de entrada no portal' })).toBeVisible();
        await expect(showcase.locator('.card-title', { hasText: 'Primeiros passos no AVA' })).toBeVisible();
        await expect(category.locator('option:checked')).toHaveText('Formação inicial');
        expect(new URL(page.url()).searchParams.get('category')).toBe(parentId);

        await showcase.locator('input[name="q"]').fill('Primeiros passos');
        await showcase.locator('button[type="submit"]').click();
        await expect(showcase.locator('.card-title', { hasText: 'Primeiros passos no AVA' })).toBeVisible();
        await expect(page).toHaveURL(/q=Primeiros/);
        expect(new URL(page.url()).searchParams.get('category')).toBe(parentId);
        await page.reload();
        await expect(showcase.locator('.card-title', { hasText: 'Primeiros passos no AVA' })).toBeVisible();
        await showcase.getByRole('link', { name: 'Limpar filtros' }).click();
        const clearedUrl = new URL(page.url());
        expect(clearedUrl.searchParams.has('q')).toBe(false);
        expect(clearedUrl.searchParams.has('category')).toBe(false);
        expect(clearedUrl.searchParams.has('page')).toBe(false);
    });

    test(`summary search and pagination preserve filters on ${route}`, async ({ page }) => {
        await page.goto(route);
        const showcase = page.locator('.local-catalogo-publico');
        const category = showcase.locator('select[name="category"]');
        const testCategory = '[TESTE T04] Validação do catálogo';
        const categoryId = await category.locator('option').filter({ hasText: testCategory }).getAttribute('value');
        expect(categoryId).toBeTruthy();

        await category.selectOption({ label: testCategory });
        await showcase.locator('input[name="q"]').fill('validadorpaginacao');
        await showcase.locator('button[type="submit"]').click();
        await expect(showcase.locator('.card-title')).toHaveCount(12);
        await expect(showcase.locator('.card-title').first()).toHaveText('[TESTE T04] Curso de validação 01');

        await showcase.getByRole('link', { name: 'Página 2', exact: true }).click();
        let params = new URL(page.url()).searchParams;
        expect(params.get('q')).toBe('validadorpaginacao');
        expect(params.get('category')).toBe(categoryId);
        expect(params.get('page')).toBe('1');
        await expect(showcase.locator('.card-title')).toHaveCount(3);
        await expect(showcase.locator('.card-title').last()).toHaveText('[TESTE T04] Curso de validação 15');
        await page.reload();
        await expect(showcase.locator('.card-title')).toHaveCount(3);
        await expect(category.locator('option:checked')).toHaveText(testCategory);

        await showcase.locator('input[name="q"]').fill('achadoresumosingular');
        await showcase.locator('button[type="submit"]').click();
        params = new URL(page.url()).searchParams;
        expect(params.get('page')).not.toBe('1');
        expect(params.get('category')).toBe(categoryId);
        await expect(showcase.locator('.card-title')).toHaveCount(1);
        await expect(showcase.locator('.card-title')).toHaveText('[TESTE T04] Curso de validação 15');
        await showcase.getByRole('link', { name: 'Limpar filtros' }).click();
        params = new URL(page.url()).searchParams;
        for (const name of ['q', 'category', 'page']) expect(params.has(name)).toBe(false);
    });
}
