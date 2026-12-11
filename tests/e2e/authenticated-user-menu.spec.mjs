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
    const trigger = menu.locator('summary').first();
    await expect(trigger).toHaveClass(/\bbtn-primary\b/);
    const loginButtonColor = await page.evaluate(() => {
        const button = document.createElement('a');
        button.className = 'btn btn-primary';
        document.body.append(button);
        const color = getComputedStyle(button).backgroundColor;
        button.remove();
        return color;
    });
    await expect(trigger).toHaveCSS('background-color', loginButtonColor);
    await expect(menu.locator('.theme-moocuems-header__username')).toHaveText('Administrador Usuário');
    await trigger.click();
    await expect(menu.locator('.theme-moocuems-header__user-menu')).toBeVisible();
    await expect(menu.locator('.theme-moocuems-header__user-menu')).toContainText('Sair');

    await page.keyboard.press('Escape');
    await expect(menu).not.toHaveAttribute('open', '');

    for (const route of ['/my/', '/local/catalogo_publico/index.php']) {
        await page.goto(route);
        await page.evaluate(() => new Promise(resolve => require(['theme_boost/loader'], resolve)));

        const internalMenu = page.locator('[data-region="usermenu"]');
        const internalTrigger = internalMenu.locator('#user-menu-toggle');
        await expect(internalTrigger).toHaveAttribute('data-bs-toggle', 'dropdown');
        await internalTrigger.click();
        await expect(internalMenu.locator('#user-action-menu.dropdown-menu.show')).toBeVisible();
        await expect(internalMenu.locator('#user-action-menu')).toContainText('Sair');
    }
});
