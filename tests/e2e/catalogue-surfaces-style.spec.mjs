import { expect, test } from '@playwright/test';

for (const width of [1280, 801, 375, 320]) {
    test('standalone catalog matches showcase styling at ' + width + 'px', async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        const measure = async route => {
            await page.goto(route);
            const showcase = page.locator('.local-catalogo-publico');
            await expect(showcase.locator('.local-catalogo-publico__card').first()).toBeVisible();
            return showcase.evaluate(section => {
                const css = (selector, properties) => {
                    const styles = getComputedStyle(section.querySelector(selector));
                    return Object.fromEntries(properties.map(name => [name, styles.getPropertyValue(name)]));
                };
                return {
                    filters: css('.local-catalogo-publico__filters', ['background-color', 'border-radius', 'padding']),
                    control: css('.local-catalogo-publico__filters input', ['border-radius', 'min-height']),
                    columns: getComputedStyle(section.querySelector('.local-catalogo-publico__grid')).gridTemplateColumns.split(' ').length,
                    card: css('.local-catalogo-publico__card', ['border-radius', 'box-shadow']),
                    category: css('.local-catalogo-publico__card-category', ['background-color', 'border-radius', 'color']),
                    title: css('.local-catalogo-publico__card .card-title a', ['color', 'text-decoration-line']),
                    footer: css('.local-catalogo-publico__card-footer', ['border-top-width', 'padding-top']),
                };
            });
        };
        const home = await measure('/?q=validadorpaginacao');
        const standalone = await measure('/local/catalogo_publico/index.php?q=validadorpaginacao');
        expect(standalone).toEqual(home);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    });
}
