import { expect, test } from '@playwright/test';

test('theme editorial settings customize and hide home content without affecting standalone catalogue', async ({ page }) => {
    test.skip(process.env.MOOCUEMS_EDITORIAL_FIXTURE !== '1', 'Requires temporary local editorial settings fixture.');
    await page.goto('/');
    await expect(page.locator('.theme-moocuems-hero__eyebrow')).toHaveCount(0);
    await expect(page.locator('.theme-moocuems-hero h1')).toHaveClass(/visually-hidden/);
    await expect(page.locator('.theme-moocuems-hero__button')).toHaveText('Ver formações de teste');
    await expect(page.locator('.local-catalogo-publico > h2')).toHaveText('Vitrine de teste');
    await expect(page.locator('.local-catalogo-publico > h2')).toHaveClass(/visually-hidden/);
    await expect(page.locator('#como-funciona h2')).toHaveText('Orientações de teste');
    await expect(page.locator('#como-funciona li')).toHaveCount(3);
    await expect(page.locator('#como-funciona')).not.toContainText('Acesse o curso');
    await expect(page.locator('#como-funciona li').first()).toContainText('Etapa de teste');
    await expect(page.locator('#como-funciona li').last()).toContainText('Quarta etapa de teste');
    await page.goto('/local/catalogo_publico/index.php');
    await expect(page.locator('.local-catalogo-publico > h1')).toHaveText('Catálogo de cursos');
    await expect(page.locator('.local-catalogo-publico > h1')).not.toHaveClass(/visually-hidden/);
});

test('entire optional sections can be disabled', async ({ page }) => {
    test.skip(process.env.MOOCUEMS_EDITORIAL_FIXTURE !== '2', 'Requires optional-section fixture.');
    await page.goto('/');
    await expect(page.locator('#como-funciona')).toHaveCount(0);
    await expect(page.locator('#sobre')).toHaveCount(0);
    await expect(page.locator('.local-catalogo-publico')).toBeVisible();
});
