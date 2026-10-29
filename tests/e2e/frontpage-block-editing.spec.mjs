import { expect, test } from '@playwright/test';

test('editing the front page renders the catalogue block controls without a capability error', async ({ page }) => {
    const password = process.env.MOODLE_ADMIN_PASSWORD;
    if (!password) {
        throw new Error('MOODLE_ADMIN_PASSWORD must be set to run this local test.');
    }

    await page.goto('/login/index.php', { waitUntil: 'domcontentloaded' });
    await page.locator('#username').fill('admin');
    await page.locator('#password').fill(password);
    await Promise.all([
        page.waitForURL(url => !url.pathname.endsWith('/login/index.php')),
        page.locator('#loginbtn').click(),
    ]);
    await page.goto('/?redirect=0', { waitUntil: 'domcontentloaded' });

    const form = page.locator('.theme-moocuems-header__editing form');
    await Promise.all([
        page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
        form.evaluate(element => {
            element.querySelector('input[name="setmode"]').checked = true;
            element.submit();
        }),
    ]);

    await expect(page.locator('body')).not.toContainText('does not define the standard capability');
    await expect(page.getByRole('region', { name: 'Adicionar um bloco' })).toBeVisible();

    const actionsMenu = page.getByRole('menuitem', { name: 'Menu de ações' });
    await expect(actionsMenu).toBeVisible();

    const enabledForm = page.locator('.theme-moocuems-header__editing form');
    await Promise.all([
        page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
        enabledForm.evaluate(element => {
            element.querySelector('input[name="setmode"]').checked = false;
            element.submit();
        }),
    ]);

    await expect(page.getByRole('region', { name: 'Adicionar um bloco' })).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Adicionar uma atividade ou recurso' })).toHaveCount(0);
});

test('the visible editing switch returns the Moodle45 front page to its public state', async ({ page }) => {
    const password = process.env.MOODLE_ADMIN_PASSWORD;
    if (!password) {
        throw new Error('MOODLE_ADMIN_PASSWORD must be set to run this local test.');
    }

    await page.goto('/login/index.php', { waitUntil: 'domcontentloaded' });
    await page.locator('#username').fill('admin');
    await page.locator('#password').fill(password);
    await Promise.all([
        page.waitForURL(url => !url.pathname.endsWith('/login/index.php')),
        page.locator('#loginbtn').click(),
    ]);
    await page.goto('/?redirect=0', { waitUntil: 'domcontentloaded' });

    const editSwitch = page.locator('.theme-moocuems-header__editing input[name="setmode"]');
    await Promise.all([
        page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
        editSwitch.check(),
    ]);

    const enabledSwitch = page.locator('.theme-moocuems-header__editing input[name="setmode"]');
    await expect(enabledSwitch).toBeChecked();
    await expect(page.getByRole('region', { name: 'Adicionar um bloco' })).toBeVisible();

    await enabledSwitch.uncheck();
    await page.waitForTimeout(500);
    await page.goto('/?redirect=0', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.theme-moocuems-header__editing input[name="setmode"]')).not.toBeChecked();
    await expect(page.getByRole('region', { name: 'Adicionar um bloco' })).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Adicionar uma atividade ou recurso' })).toHaveCount(0);
});
