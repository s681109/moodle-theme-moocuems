import { execFileSync } from 'node:child_process';
import { expect, test } from '@playwright/test';

test('public detail does not expose restricted content or hidden courses to authenticated users', async ({ page }) => {
    const username = process.env.CATALOGO_USER;
    const password = process.env.CATALOGO_PASSWORD;
    test.skip(!username || !password, 'Requer execução isolada com fixture de usuário e curso T08.');
    test.setTimeout(120000);
    const fixture = mode => JSON.parse(execFileSync('D:/wamp64/bin/php/php8.4.15/php.exe', [
        '-d', 'max_input_vars=5000', '.scratch/catalogo-publico/fixtures-atualizacao.php', mode,
    ], { encoding: 'utf8' }));
    await page.goto('/login/index.php');
    await page.locator('#username').fill(username);
    await page.locator('#password').fill(password);
    await page.locator('#loginbtn').click();
    for (let count = 0; count < 5; count++) {
        const consent = page.getByRole('button', { name: /^Eu concordo com/ });
        if (!await consent.isVisible()) break;
        await consent.click();
    }
    const { id } = fixture('prepare');
    try {
        let response = await page.goto(`/local/catalogo_publico/details.php?id=${id}`);
        expect(response.status()).toBe(200);
        await expect(page.locator('.local-catalogo-publico__details')).toContainText('Tópico T08 inicial');
        fixture('restricttopic');
        response = await page.goto(`/local/catalogo_publico/details.php?id=${id}`);
        expect(response.status()).toBe(200);
        const details = page.locator('.local-catalogo-publico__details');
        await expect(details).toContainText('resumot08inicial');
        await expect(details).not.toContainText('Tópico T08 inicial');
        await expect(details).not.toContainText('Texto Tópico T08 inicial');
        fixture('hide');
        response = await page.goto(`/local/catalogo_publico/details.php?id=${id}`);
        expect(response.status()).toBe(404);
        await expect(page.locator('body')).not.toContainText('[TESTE T08] Atualização inicial');
        await page.goto('/local/catalogo_publico/index.php?q=resumot08inicial');
        await expect(page.locator('.local-catalogo-publico')).not.toContainText('[TESTE T08] Atualização inicial');
    } finally {
        fixture('restore');
    }
});
