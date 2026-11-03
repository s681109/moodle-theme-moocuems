import { expect, test } from '@playwright/test';

const detailsid = process.env.MOODLE_DETAILS_COURSE_ID ?? '8';

async function tabTo(page, target, limit = 100) {
    for (let i = 0; i < limit; i++) {
        if (await target.evaluate(element => element === document.activeElement)) return;
        await page.keyboard.press('Tab');
    }
    throw new Error('Elemento não foi alcançado por Tab após ' + limit + ' movimentos.');
}

for (const viewport of [{ width: 1280, height: 800 }, { width: 375, height: 812 }, { width: 320, height: 800 }]) {
    test('public catalogue keyboard and empty state at ' + viewport.width + 'px', async ({ page }) => {
        await page.setViewportSize(viewport);
        await page.goto('/');
        await expect(page.getByRole('navigation', { name: 'Navegação principal' })).toBeVisible();
        await expect(page.locator('#maincontent')).toHaveCount(1);
        const showcase = page.locator('.local-catalogo-publico');
        const search = showcase.locator('input[name="q"]');
        await expect(search).toBeVisible();
        await expect(search).toHaveAccessibleName(/\S/);
        await expect(showcase.getByRole('combobox', { name: 'Categoria' })).toBeVisible();
        await expect(showcase.getByRole('combobox', { name: 'Nível' })).toBeVisible();
        await search.focus();
        await expect(search).toBeFocused();
        const focusStyle = await search.evaluate(element => {
            const style = getComputedStyle(element);
            return { outline: style.outlineStyle, shadow: style.boxShadow };
        });
        expect(focusStyle.outline !== 'none' || focusStyle.shadow !== 'none').toBe(true);
        await page.keyboard.press('Tab');
        await expect(showcase.getByRole('combobox', { name: 'Categoria' })).toBeFocused();
        await page.keyboard.press('Shift+Tab');
        await expect(search).toBeFocused();
        await page.keyboard.type('termoinexistentevalidacaot08');
        await page.keyboard.press('Enter');
        await expect(showcase.getByRole('status')).toBeVisible();
        await expect(showcase.getByRole('link', { name: 'Limpar filtros' })).toBeVisible();
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow).toBeLessThanOrEqual(1);
        await showcase.getByRole('link', { name: 'Limpar filtros' }).focus();
        await expect(showcase.getByRole('link', { name: 'Limpar filtros' })).toBeFocused();
        await page.keyboard.press('Enter');
        await expect(showcase.locator('.card-title').first()).toBeVisible();
    });

    test('course details fit the viewport at ' + viewport.width + 'px', async ({ page }) => {
        await page.setViewportSize(viewport);
        await page.goto('/local/catalogo_publico/details.php?id=' + detailsid);
        const details = page.locator('.local-catalogo-publico__details');
        await expect(details.locator('.moocuems-course-details__access')).toBeVisible();
        await expect(details.locator('.local-catalogo-publico__syllabus')).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
        for (const image of await details.locator('img').all()) {
            expect(await image.getAttribute('alt')).not.toBeNull();
        }
    });

    test('keyboard reaches filters, pagination and details at ' + viewport.width + 'px', async ({ page }) => {
        await page.setViewportSize(viewport);
        await page.goto('/?q=validadorpaginacao');
        const showcase = page.locator('.local-catalogo-publico');
        const search = showcase.locator('input[name="q"]');
        await expect(search).toHaveAccessibleName(/\S/);
        const category = showcase.getByRole('combobox', { name: 'Categoria' });
        const level = showcase.getByRole('combobox', { name: 'Nível' });
        const submit = showcase.getByRole('button', { name: 'Filtrar' });
        await tabTo(page, search);
        await expect(search).toBeFocused();
        await page.keyboard.press('Tab');
        await expect(category).toBeFocused();
        await page.keyboard.press('Tab');
        await expect(level).toBeFocused();
        await page.keyboard.press('Tab');
        await expect(submit).toBeFocused();
        const next = showcase.getByRole('link', { name: 'Página 2', exact: true });
        await tabTo(page, next);
        await expect(next).toBeFocused();
        await page.keyboard.press('Enter');
        await expect(page).toHaveURL(/page=1/);
        const course = showcase.locator('.card-title a').first();
        await tabTo(page, course);
        await expect(course).toBeFocused();
        await page.keyboard.press('Enter');
        const details = page.locator('.local-catalogo-publico__details');
        await expect(details).toBeVisible();
        const access = details.locator('.moocuems-course-details__access');
        await tabTo(page, access);
        await expect(access).toBeFocused();
        const focusStyle = await access.evaluate(element => ({
            outline: getComputedStyle(element).outlineStyle, shadow: getComputedStyle(element).boxShadow,
        }));
        expect(focusStyle.outline !== 'none' || focusStyle.shadow !== 'none').toBe(true);
    });
}
