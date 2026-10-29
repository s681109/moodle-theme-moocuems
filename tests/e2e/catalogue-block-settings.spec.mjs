import { expect, test } from '@playwright/test';

test('administrator can edit the public catalogue showcase title in plugin settings', async ({ page }) => {
    const password = process.env.MOODLE_ADMIN_PASSWORD;
    if (!password) {
        throw new Error('MOODLE_ADMIN_PASSWORD must be set to run this local test.');
    }

    await page.goto('/login/index.php', { waitUntil: 'domcontentloaded' });
    await page.locator('#username').fill('admin');
    await page.locator('#password').fill(password);
    const loginResponse = page.waitForResponse(response =>
        response.url().includes('/login/index.php') && response.request().method() === 'POST'
    );
    await page.locator('#loginbtn').click();
    await loginResponse;

    await page.goto('/admin/settings.php?section=blocksettingcatalogo_publico', {
        waitUntil: 'domcontentloaded',
    });
    await expect(page.getByRole('textbox', { name: 'Título da vitrine', exact: true })).toBeVisible();
    await expect(page.locator('input[type="checkbox"][name="s_block_catalogo_publico_showtitle"]')).toBeVisible();
});

test('administrator can hide the showcase title without hiding the catalogue', async ({ page }) => {
    const password = process.env.MOODLE_ADMIN_PASSWORD;
    if (!password) {
        throw new Error('MOODLE_ADMIN_PASSWORD must be set to run this local test.');
    }

    await page.goto('/login/index.php', { waitUntil: 'domcontentloaded' });
    await page.locator('#username').fill('admin');
    await page.locator('#password').fill(password);
    await page.locator('#loginbtn').click();
    await page.waitForLoadState('domcontentloaded');

    const settingsUrl = '/admin/settings.php?section=blocksettingcatalogo_publico';
    const checkbox = page.locator('input[type="checkbox"][name="s_block_catalogo_publico_showtitle"]');
    const save = page.getByRole('button', { name: /Salvar mudanças/ });

    try {
        await page.goto(settingsUrl, { waitUntil: 'domcontentloaded' });
        if (await checkbox.isChecked()) {
            await checkbox.uncheck();
        }
        await save.click();
        await page.waitForLoadState('domcontentloaded');

        await page.goto('/?redirect=0', { waitUntil: 'domcontentloaded' });
        await expect(page.getByRole('heading', { name: /Vitrine do cat/ })).toHaveCount(0);
        await expect(page.locator('.local-catalogo-publico > h2')).toBeVisible();
    } finally {
        await page.goto(settingsUrl, { waitUntil: 'domcontentloaded' });
        if (!(await checkbox.isChecked())) {
            await checkbox.check();
            await save.click();
            await page.waitForLoadState('domcontentloaded');
        }
    }
});
