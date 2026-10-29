import { expect, test } from '@playwright/test';
import { createRequire } from 'node:module';

const axePath = createRequire(import.meta.url).resolve('axe-core/axe.min.js');
async function checkAccessibility(page) {
    if (!await page.evaluate(() => Boolean(window.axe))) await page.addScriptTag({ path: axePath });
    const violations = await page.evaluate(async () => {
        const result = await window.axe.run(document, {
            runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
        });
        return result.violations.map(({ id, impact, nodes }) => ({ id, impact, targets: nodes.map(node => node.target) }));
    });
    expect(violations).toEqual([]);
}

for (const viewport of [{ width: 1280, height: 800 }, { width: 375, height: 812 }]) {
    test('regular user catalogue journey at ' + viewport.width + 'px', async ({ page }) => {
        test.skip(!process.env.CATALOGO_USER || !process.env.CATALOGO_PASSWORD, 'Requer fixture de usuário T08.');
        await page.setViewportSize(viewport);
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
        const header = page.locator('.theme-moocuems-header');
        await expect(header.getByRole('link', { name: 'Meus cursos' })).toHaveCount(1);
        await expect(header.getByRole('link', { name: 'Administração do site' })).toHaveCount(0);
        const menu = header.locator('[data-region="usermenu"]');
        await expect(menu.locator('.theme-moocuems-header__username')).toContainText('Teste T08');
        await checkAccessibility(page);
        await menu.locator('summary').focus();
        await page.keyboard.press('Enter');
        await expect(menu.locator('.theme-moocuems-header__user-menu')).toContainText('Sair');
        await checkAccessibility(page);
        await page.keyboard.press('Escape');
        await expect(menu).not.toHaveAttribute('open', '');
        await header.getByRole('link', { name: 'Meus cursos' }).click();
        await expect(page.getByRole('link', { name: /\[TESTE T08\] Atualização inicial/ }).first()).toBeVisible();
        await page.goto('/');
        const showcase = page.locator('.local-catalogo-publico');
        await showcase.getByRole('searchbox', { name: 'Buscar cursos' }).fill('resumot08inicial');
        await showcase.getByRole('searchbox', { name: 'Buscar cursos' }).press('Enter');
        await showcase.locator('.card-title a', { hasText: '[TESTE T08] Atualização inicial' }).click();
        await expect(page.locator('.local-catalogo-publico__details')).toBeVisible();
        await expect(page.locator('#user-menu-toggle')).toHaveAccessibleName(/Menu do usuário.*Teste T08 Usuário comum/);
        await checkAccessibility(page);
        await page.getByRole('link', { name: 'Acessar curso' }).click();
        await expect(page).toHaveURL(/\/course\/view\.php\?id=/);
        await expect(page.getByRole('heading', { name: '[TESTE T08] Atualização inicial' }).first()).toBeVisible();
        if (process.env.CATALOGO_ROLE === 'editingteacher') {
            await expect(page.getByRole('checkbox', { name: 'Modo de edição' })).toBeVisible();
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    });
}
