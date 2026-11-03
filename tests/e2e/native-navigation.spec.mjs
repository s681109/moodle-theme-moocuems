import { expect, test } from '@playwright/test';

for (const width of [1440, 1280, 1024, 375, 320]) {
    test('native secondary navigation works by keyboard at ' + width + 'px', async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto('/');
        const menu = page.locator('[data-region="secondary-navigation"]');
        const trigger = menu.locator('summary').first();
        await expect(page.getByRole('navigation', { name: 'Navegação principal' }).getByRole('link', { name: 'Validar certificado' })).toHaveAttribute('href', /\/mod\/customcert\/verify_certificate\.php$/);
        await expect(trigger).toBeVisible();
        await expect(trigger).toHaveText('Mais');
        await trigger.focus();
        await page.keyboard.press('Enter');
        await expect(menu.getByRole('link', { name: 'Como funciona' })).toBeVisible();
        await expect(menu.getByRole('link', { name: 'Sobre' })).toBeVisible();
        await menu.getByRole('link', { name: 'Sobre' }).focus();
        await page.keyboard.press('Escape');
        await expect(menu).not.toHaveAttribute('open', '');
        await expect(trigger).toBeFocused();
        await trigger.click();
        await expect(menu).toHaveAttribute('open', '');
        await page.locator('h1').click();
        await expect(menu).not.toHaveAttribute('open', '');
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    });
}
