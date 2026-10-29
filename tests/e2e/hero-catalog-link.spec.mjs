import { expect, test } from '@playwright/test';

test('hero button opens the same public catalogue as the navigation', async ({ page }) => {
    await page.goto('/');
    const button = page.locator('.theme-moocuems-hero__button');
    const catalog = page.locator('.theme-moocuems-header').getByRole('link', { name: 'Cursos', exact: true });
    await expect(button).toBeVisible();
    expect(await button.getAttribute('href')).toBe(await catalog.getAttribute('href'));
    await button.click();
    await expect(page).toHaveURL(/\/local\/catalogo_publico\/index\.php/);
    await expect(page.locator('.local-catalogo-publico')).toBeVisible();
});
