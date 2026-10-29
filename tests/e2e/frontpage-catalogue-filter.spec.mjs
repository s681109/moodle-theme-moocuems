import { expect, test } from '@playwright/test';

test('authenticated front-page catalogue filters stay on the front page', async ({ page }) => {
    const password = process.env.MOODLE_ADMIN_PASSWORD;
    if (!password) {
        throw new Error('MOODLE_ADMIN_PASSWORD must be set to run this local test.');
    }

    await page.goto('/login/index.php', { waitUntil: 'load' });
    await page.locator('#username').fill('admin');
    await page.locator('#password').fill(password);
    // Moodle may pass through loginredirect=1 before redirecting to the dashboard.
    // Wait for the authenticated interface before navigating explicitly to the home.
    await page.locator('#loginbtn').click({ noWaitAfter: true });
    await expect(page.getByRole('button', { name: /Menu do usuário/i })).toBeVisible({ timeout: 30000 });

    await page.goto('/?redirect=0', { waitUntil: 'domcontentloaded' });
    const showcase = page.locator('.local-catalogo-publico');
    const category = showcase.getByRole('combobox', { name: 'Categoria' });
    const level = showcase.getByRole('combobox', { name: 'Nível' });
    await category.selectOption('5');
    await level.selectOption('1');

    await Promise.all([
        page.waitForURL(url => url.pathname === '/' && url.searchParams.get('category') === '5' && url.searchParams.get('level') === '1', { waitUntil: 'commit' }),
        showcase.getByRole('button', { name: 'Filtrar' }).click(),
    ]);

    await page.waitForLoadState('domcontentloaded');
    const currenturl = new URL(page.url());
    expect(currenturl.searchParams.get('redirect')).toBe('0');
    expect(currenturl.pathname).toBe('/');
    await expect(category).toHaveValue('5');
    await expect(level).toHaveValue('1');
    await expect(showcase.locator('.local-catalogo-publico__card')).toHaveCount(1);
});
