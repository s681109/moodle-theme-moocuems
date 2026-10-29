import { expect, test } from '@playwright/test';

for (const viewport of [{ width: 1280, height: 800 }, { width: 375, height: 812 }]) {
    test('authenticated catalogue journey at ' + viewport.width + 'px', async ({ page }) => {
        const password = process.env.MOODLE_ADMIN_PASSWORD;
        test.skip(!password, 'Requer MOODLE_ADMIN_PASSWORD; não armazenar credenciais no repositório.');
        await page.setViewportSize(viewport);
        await page.goto('/login/index.php');
        await page.locator('#username').fill('admin');
        await page.locator('#password').fill(password);
        await page.locator('#loginbtn').click();
        await page.goto('/');

        const menu = page.locator('[data-region="usermenu"]');
        const trigger = menu.locator('summary').first();
        await trigger.focus();
        await page.keyboard.press('Enter');
        await expect(menu.locator('.theme-moocuems-header__user-menu')).toBeVisible();
        await expect(menu.locator('.theme-moocuems-header__user-menu')).toContainText('Sair');
        await page.keyboard.press('Escape');
        await expect(menu).not.toHaveAttribute('open', '');

        const showcase = page.locator('.local-catalogo-publico');
        const search = showcase.getByRole('searchbox', { name: 'Buscar cursos' });
        await expect(search).toBeVisible();
        await search.focus();
        await page.keyboard.type('achadoresumosingular');
        await page.keyboard.press('Enter');
        const course = showcase.locator('.card-title a', { hasText: '[TESTE T04] Curso de validação 15' });
        await expect(course).toBeVisible();
        await course.focus();
        await expect(course).toBeFocused();
        await page.keyboard.press('Enter');
        await expect(page.locator('.local-catalogo-publico__details')).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);

        const detailsMenu = page.getByRole('button', { name: /Menu do usuário/ });
        await detailsMenu.focus();
        await page.keyboard.press('Enter');
        await expect(detailsMenu).toHaveAttribute('aria-expanded', 'true');
        await page.keyboard.press('Escape');
        await expect(detailsMenu).toHaveAttribute('aria-expanded', 'false');
    });
}
