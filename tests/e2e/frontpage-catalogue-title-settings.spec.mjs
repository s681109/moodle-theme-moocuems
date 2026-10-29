import { expect, test } from '@playwright/test';

test('front page titles reflect the block and theme settings', async ({ page }) => {
    const password = process.env.MOODLE_ADMIN_PASSWORD;
    if (!password) {
        throw new Error('MOODLE_ADMIN_PASSWORD must be set to run this local test.');
    }

    await page.goto('/login/index.php', { waitUntil: 'domcontentloaded' });
    await page.locator('#username').fill('admin');
    await page.locator('#password').fill(password);
    await page.locator('#loginbtn').click();
    await page.waitForLoadState('domcontentloaded');

    await page.goto('/admin/settings.php?section=blocksettingcatalogo_publico', {
        waitUntil: 'domcontentloaded',
    });
    await expect(page.locator('input[name="s_block_catalogo_publico_title"]')).toBeVisible();

    await page.goto('/admin/settings.php?section=themesettingmoocuems', {
        waitUntil: 'domcontentloaded',
    });
    await page.locator('a[href*="theme_moocuems_homecontent"]').click();
    await expect(page.locator('input[name="s_theme_moocuems_catalogtitle"]')).toBeVisible();

    await page.goto('/?redirect=0', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { name: /Vitrine do cat/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Cursos', exact: true })).toBeVisible();
});
