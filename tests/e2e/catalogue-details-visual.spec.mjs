import { expect, test } from '@playwright/test';
import { createRequire } from 'node:module';

const axePath = createRequire(import.meta.url).resolve('axe-core/axe.min.js');

for (const width of [375, 1280]) {
    test(`course details use the responsive theme layout at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto('/local/catalogo_publico/index.php');
        await page.locator('input[name="q"]').fill('Comunicação e fluxos institucionais');
        await page.locator('.local-catalogo-publico__filters button').click();
        await page.getByRole('link', { name: 'Comunicação e fluxos institucionais', exact: true }).click();
        const detail = page.locator('.moocuems-course-details');
        await expect(detail.getByRole('heading', { level: 1 })).toHaveText('Comunicação e fluxos institucionais');
        await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
        await expect(detail.getByRole('link', { name: 'Voltar ao catálogo' })).toHaveAttribute('href', /\/local\/catalogo_publico\/index\.php$/);
        await expect(detail.locator('.moocuems-course-details__topic').first()).toBeVisible();
        await expect(detail.locator('.moocuems-course-details__topic--general h3')).toHaveText('Introdução');
        await expect(detail.locator('.moocuems-course-details__topic a')).toHaveCount(0);
        const facts = detail.locator('.moocuems-course-details__metadata');
        await expect(facts).toHaveCount(5);
        await expect(facts.locator('dt i[aria-hidden="true"]')).toHaveCount(5);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
        await page.addScriptTag({ path: axePath });
        const violations = await page.evaluate(async () => (await window.axe.run(document, {
            runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
        })).violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) })));
        expect(violations).toEqual([]);
        await page.screenshot({ path: `.scratch/catalogo-publico/detalhes-${width}.png`, fullPage: true });
    });
}

test('sections flow down each column in their original order', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/local/catalogo_publico/details.php?id=8');
    const topics = page.locator('.moocuems-course-details__topics');
    await topics.evaluate(container => {
        const original = container.querySelector('.moocuems-course-details__topic');
        container.replaceChildren();
        for (let i = 0; i < 6; i++) {
            const section = original.cloneNode(true);
            section.classList.remove('moocuems-course-details__topic--general');
            section.querySelector('div').replaceChildren(Object.assign(document.createElement('h3'), { textContent: `Seção ${i + 1}` }));
            container.appendChild(section);
        }
    });
    const positions = await topics.locator('section').evaluateAll(sections => sections.map(section => {
        const rect = section.getBoundingClientRect();
        return { x: rect.x, y: rect.y };
    }));
    expect(positions[0].x).toBe(positions[1].x);
    expect(positions[1].x).toBe(positions[2].x);
    expect(positions[0].y).toBeLessThan(positions[1].y);
    expect(positions[1].y).toBeLessThan(positions[2].y);
    expect(positions[3].x).toBeGreaterThan(positions[2].x);
    await page.setViewportSize({ width: 375, height: 900 });
    const mobile = await topics.locator('section').evaluateAll(sections => sections.map(section => {
        const rect = section.getBoundingClientRect();
        return { x: rect.x, y: rect.y };
    }));
    for (let i = 1; i < mobile.length; i++) {
        expect(mobile[i].x).toBe(mobile[0].x);
        expect(mobile[i].y).toBeGreaterThan(mobile[i - 1].y);
    }
});
