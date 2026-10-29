import { execFileSync } from 'node:child_process';
import { expect, test } from '@playwright/test';

test.skip(!process.env.CATALOGO_MUTATION_TEST, 'Requer fixture próprio; use executar-teste-atualizacao.cjs.');
test('updates and eligibility are visible on the next HTTP request without cron', async ({ request }) => {
    test.setTimeout(120000);
    const fixture = mode => JSON.parse(execFileSync('D:/wamp64/bin/php/php8.4.15/php.exe', [
        '-d', 'max_input_vars=5000', '.scratch/catalogo-publico/fixtures-atualizacao.php', mode,
    ], { encoding: 'utf8' }));
    const { id } = fixture('prepare');
    try {
        let response = await request.get('/local/catalogo_publico/details.php?id=' + id);
        expect(response.status()).toBe(200);
        let html = await response.text();
        expect(html).toContain('resumot08inicial');
        expect(html).toContain('Tópico T08 inicial');
        expect(html).toContain('duracaot08inicial');

        fixture('update');
        response = await request.get('/local/catalogo_publico/details.php?id=' + id);
        expect(response.status()).toBe(200);
        html = await response.text();
        expect(html).toContain('resumot08alterado');
        expect(html).toContain('Tópico T08 alterado');
        expect(html).toContain('duracaot08alterada');
        expect(html).not.toContain('duracaot08inicial');
        expect(html).not.toContain('resumot08inicial');
        const catalog = await request.get('/local/catalogo_publico/index.php?q=resumot08alterado');
        expect(await catalog.text()).toContain('[TESTE T08] Atualização alterada');

        fixture('hidetopic');
        response = await request.get('/local/catalogo_publico/details.php?id=' + id);
        expect(response.status()).toBe(200);
        html = await response.text();
        expect(html).toContain('resumot08alterado');
        expect(html).not.toContain('Tópico T08 alterado');
        expect(html).not.toContain('Texto Tópico T08 alterado');

        fixture('restricttopic');
        response = await request.get('/local/catalogo_publico/details.php?id=' + id);
        expect(response.status()).toBe(200);
        html = await response.text();
        expect(html).toContain('resumot08alterado');
        expect(html).not.toContain('Tópico T08 alterado');
        expect(html).not.toContain('Texto Tópico T08 alterado');

        fixture('hide');
        response = await request.get('/local/catalogo_publico/details.php?id=' + id);
        expect(response.status()).toBe(404);
        expect(await response.text()).not.toContain('[TESTE T08] Atualização alterada');
        const hidden = await request.get('/local/catalogo_publico/index.php?q=resumot08alterado');
        expect(await hidden.text()).not.toContain('[TESTE T08] Atualização alterada');
    } finally {
        fixture('restore');
    }
});
