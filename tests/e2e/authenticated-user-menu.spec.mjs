import { expect, test } from '@playwright/test';

test('authenticated administrator can open the user menu', async ({ page }) => {
    const password = process.env.MOODLE_ADMIN_PASSWORD;
    if (!password) {
        throw new Error('MOODLE_ADMIN_PASSWORD must be set to run this local test.');
    }

    await page.goto('/login/index.php');
    await page.locator('#username').fill('admin');
    await page.locator('#password').fill(password);
    await page.locator('#loginbtn').click();
    await page.goto('/');

    const menu = page.locator('[data-region="usermenu"]');
    await expect(menu.locator('.theme-moocuems-header__username')).toHaveText('Administrador Usuário');
    await menu.locator('summary').first().click();
    await expect(menu.locator('.theme-moocuems-header__user-menu')).toBeVisible();
    await expect(menu.locator('.theme-moocuems-header__user-menu')).toContainText('Sair');

    await page.keyboard.press('Escape');
    await expect(menu).not.toHaveAttribute('open', '');
});
