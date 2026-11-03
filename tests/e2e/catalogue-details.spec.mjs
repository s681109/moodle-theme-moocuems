import { execFileSync } from 'node:child_process';
import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false });

for (const route of ['/', '/local/catalogo_publico/index.php']) {
    test(`public course details are reachable from ${route}`, async ({ page }) => {
        await page.goto(route);
        const showcase = page.locator('.local-catalogo-publico');
        await showcase.locator('input[name="q"]').fill('achadoresumosingular');
        await showcase.locator('button[type="submit"]').click();
        const link = showcase.getByRole('link', { name: '[TESTE T04] Curso de validação 15', exact: true });
        await expect(link).toHaveCount(1);
        await link.click();
        const courseId = new URL(page.url()).searchParams.get('id');
        expect(courseId).toBeTruthy();
        await expect(page.locator('.local-catalogo-publico__details').getByRole('heading', { name: '[TESTE T04] Curso de validação 15', exact: true })).toBeVisible();
        await expect(page.locator('.local-catalogo-publico__details-category')).toHaveText('[TESTE T04] Validação do catálogo');
        await expect(page.locator('.local-catalogo-publico__details')).toContainText('achadoresumosingular');
        await expect(page.locator('.local-catalogo-publico__details-image')).toBeVisible();
        const accesslink = page.locator('.moocuems-course-details__access');
        await expect(accesslink).toHaveAttribute('href', new RegExp(`/course/view\\.php\\?id=${courseId}$`));
        await expect(accesslink).not.toHaveText('');
        await expect(page.locator('.local-catalogo-publico__details')).not.toContainText(/vagas|inscrição garantida/i);
        await accesslink.click();
        expect(new URL(page.url()).pathname).toMatch(/^\/(course\/view|login\/index|enrol\/index)\.php$/);
    });
}

test('hidden and nonexistent course details return the same generic 404', async ({ page }) => {
    const fixture = JSON.parse(execFileSync(process.env.MOODLE_PHP ?? 'D:/wamp64/bin/php/php8.4.15/php.exe', [
        '-d', 'max_input_vars=5000', 'tests/fixtures/catalogue-details.php', '--create',
    ], { encoding: 'utf8', env: process.env }));
    for (const id of [fixture.hiddenid, 999999999]) {
        const response = await page.goto(`/local/catalogo_publico/details.php?id=${id}`);
        expect(response.status()).toBe(404);
        await expect(page.locator('#region-main').getByRole('heading', { name: 'Curso não encontrado' })).toBeVisible();
        await expect(page.locator('body')).not.toContainText('Dado reservado curso oculto');
        await expect(page.locator('body')).not.toContainText('segredotesteoculto');
        await expect(page.locator('body')).not.toContainText('[TESTE T04] Validação do catálogo');
    }
});
