import { expect, test } from '@playwright/test';

test('configured footer titles and fifteen links render safely', async ({ page }) => {
    test.skip(process.env.MOOCUEMS_FOOTER_FIXTURE !== '1', 'Requires temporary local footer settings fixture.');
    await page.goto('/');
    const footer = page.locator('.theme-moocuems-footer');
    await expect(footer.locator('nav')).toHaveCount(3);
    for (let column = 1; column <= 3; column++) {
        const nav = footer.locator('nav').nth(column - 1);
        await expect(nav.locator('h2')).toHaveText('Grupo de teste ' + column);
        await expect(nav.locator('a')).toHaveCount(5);
        await expect(nav.locator('a').last()).toHaveText('Link teste ' + column + '-5');
        await expect(nav.locator('a').last()).toHaveAttribute('href', '/?footer=' + column + '-5');
    }
    const firstLink = footer.locator('nav a').first();
    await firstLink.hover();
    await expect(firstLink).toHaveCSS('text-decoration-line', 'none');
    await page.mouse.move(0, 0);
    await firstLink.focus();
    await expect(firstLink).toHaveCSS('outline-style', 'solid');
});

test('disabled columns and unsafe links are not rendered', async ({ page }) => {
    test.skip(process.env.MOOCUEMS_FOOTER_FIXTURE !== '2', 'Requires temporary local footer settings fixture.');
    await page.goto('/');
    const footer = page.locator('.theme-moocuems-footer');
    await expect(footer.locator('nav')).toHaveCount(2);
    await expect(footer.getByText('Grupo de teste 2')).toHaveCount(0);
    await expect(footer.locator('a[href^="javascript:"]')).toHaveCount(0);
    await expect(footer.getByText('Link teste 1-1')).toHaveCount(0);
});
