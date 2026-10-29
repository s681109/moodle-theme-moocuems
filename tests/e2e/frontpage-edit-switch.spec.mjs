import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 1920, height: 1080 } });

test('front page exposes Moodle editing control to an administrator', async ({ page }) => {
    const password = process.env.MOODLE_ADMIN_PASSWORD;
    if (!password) {
        throw new Error('MOODLE_ADMIN_PASSWORD must be set to run this local test.');
    }

    await page.goto('/login/index.php', { waitUntil: 'domcontentloaded' });
    await page.locator('#username').fill('admin');
    await page.locator('#password').fill(password);
    await Promise.all([
        page.waitForURL(url => !url.pathname.endsWith('/login/index.php')),
        page.locator('#loginbtn').click(),
    ]);
    // Suppress Moodle's optional post-login redirect to the dashboard.
    await page.goto('/?redirect=0', { waitUntil: 'domcontentloaded' });

    const editingSwitch = page.locator('.theme-moocuems-header__editing input[name="setmode"]');
    await expect(editingSwitch).toBeVisible();
    await expect(editingSwitch).toBeEnabled();
    await expect(page.getByRole('button', { name: 'Configurar modo' })).toHaveCount(0);
    await expect(page.locator('[data-region="add-block-button"]')).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Adicionar uma atividade ou recurso' })).toHaveCount(0);

    const header = await page.locator('.theme-moocuems-header').boundingBox();
    const brand = await page.locator('.theme-moocuems-header__brand').boundingBox();
    const editing = await page.locator('.theme-moocuems-header__editing').boundingBox();
    expect(brand.x).toBeLessThan(header.x + (header.width * 0.1));
    expect(editing.x + editing.width).toBeGreaterThan(header.x + (header.width * 0.9));
});
