import { createRequire } from 'node:module';
import { expect, test } from '@playwright/test';

const require = createRequire(import.meta.url);
const axePath = require.resolve('axe-core/axe.min.js');
const detailsid = process.env.MOODLE_DETAILS_COURSE_ID ?? '8';
const pages = [
    ['home', '/'],
    ['estado vazio', '/?q=termoinexistentevalidacaot08'],
    ['resultados filtrados e paginados', '/?q=validadorpaginacao&page=1'],
    ['catálogo independente', '/local/catalogo_publico/index.php'],
    ['detalhes', '/local/catalogo_publico/details.php?id=' + detailsid],
];

for (const [name, route] of pages) {
  for (const width of [1280, 375, 320]) {
    test('WCAG automated checks: ' + name + ' at ' + width + 'px', async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(route);
        await page.addScriptTag({ path: axePath });
        const violations = await page.evaluate(async () => {
            const results = await window.axe.run({ include: [['#maincontent']] }, {
                runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
            });
            return results.violations.map(({ id, impact, nodes }) => ({
                id, impact, targets: nodes.map(node => node.target),
            }));
        });
        expect(violations).toEqual([]);
    });
  }
}
