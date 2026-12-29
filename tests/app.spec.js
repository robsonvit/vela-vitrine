const { test, expect } = require('@playwright/test');

async function openMore(page) {
  await page.locator('.side-nav[data-action="open-more"]').click();
}

async function showDiscover(page) {
  await openMore(page);
  await page.locator('.modal-overlay [data-action="discover"]').click();
}

async function openDev(page) {
  await openMore(page);
  await page.locator('.modal-overlay [data-action="open-dev"]').click();
}

test('carrega o perfil no padrão OnlyFans e filtra os perfis reais', async ({ page }) => {
  await page.goto('./');
  await expect(page).toHaveTitle(/onlyfans/i);
  await expect(page.locator('.profile-cover')).toBeVisible();
  await expect(page.locator('.profile-tabs')).toContainText('1 PUBLICAÇÃO');

  await showDiscover(page);
  await expect(page.locator('.profile-card')).toHaveCount(5);
  await page.locator('#profile-search').fill('Sophie');
  await expect(page.locator('.profile-card')).toHaveCount(1);
  await expect(page.locator('.profile-card h3')).toHaveText('Official Sophie Gray');
});

test('edita somente o perfil próprio e mantém os dados após recarregar', async ({ page }) => {
  await page.goto('./');
  await openDev(page);
  await page.locator('[data-action="edit-profile"][data-id="owner"]').click();
  await page.locator('#profile-name').fill('Meu Perfil Editado');
  await page.locator('#profile-price').fill('19.90');
  await page.locator('#owner-editor-form button[type="submit"]').click();

  await expect(page.locator('.profile-name-line h1')).toHaveText('Meu Perfil Editado');
  await page.reload();
  await expect(page.locator('.profile-name-line h1')).toHaveText('Meu Perfil Editado');

  await openDev(page);
  await expect(page.locator('[data-action="edit-profile"][data-id="antoofficial"]')).toHaveCount(0);
  await expect(page.locator('.dev-panel')).toContainText('Somente leitura');
});

test('simula assinatura mensal e registra em Meus planos', async ({ page }) => {
  await page.goto('./');
  await showDiscover(page);
  await page.locator('.profile-card').first().click();
  await page.locator('[data-action="start-plan"]').first().click();
  await page.locator('#checkout-name').fill('Cliente Teste');
  await page.locator('#checkout-email').fill('teste@example.com');
  await page.locator('#demo-checkout-form button[type="submit"]').click();

  await expect(page.getByText('Assinatura simulada')).toBeVisible();
  await page.getByRole('button', { name: 'Ver meus planos' }).click();
  await expect(page.getByText('Cliente Teste')).toBeVisible();
});

test('usa o link global do proprietário no checkout de outro perfil', async ({ page }) => {
  await page.goto('./');
  await openDev(page);
  await page.locator('#gateway-url').fill('https://buy.stripe.com/test_global');
  await page.locator('#site-settings-form button[type="submit"]').click();
  await page.locator('[data-action="close-dev"]').click();
  await showDiscover(page);
  await page.locator('.profile-card').first().click();
  await page.locator('[data-action="start-plan"]').first().click();

  const checkout = page.locator('[data-action="gateway-checkout"]');
  await expect(checkout).toHaveAttribute('href', 'https://buy.stripe.com/test_global');
  await expect(page.locator('.checkout-summary')).toContainText('An To Official');
  await expect(page.locator('.modal-body')).toContainText('link pertence ao seu perfil');
});

test('abre o editor do proprietário acima do painel de desenvolvedor', async ({ page }) => {
  await page.goto('./');
  await openDev(page);
  await page.locator('[data-action="edit-profile"][data-id="owner"]').click();
  const modal = page.locator('.modal-overlay');
  const dev = page.locator('.dev-overlay');
  await expect(modal).toBeVisible();
  await expect(dev).toBeVisible();
  const modalZ = await modal.evaluate((element) => Number(getComputedStyle(element).zIndex));
  const devZ = await dev.evaluate((element) => Number(getComputedStyle(element).zIndex));
  expect(modalZ).toBeGreaterThan(devZ);
});

test('persiste perfil externo adicionado com link real do OnlyFans', async ({ page }) => {
  await page.goto('./');
  await openDev(page);
  await page.locator('[data-action="add-profile"]').click();
  await page.locator('#external-name').fill('Criador Teste');
  await page.locator('#external-handle').fill('@criador_teste');
  await page.locator('#external-price').fill('12.50');
  await page.locator('#external-onlyfans').fill('https://onlyfans.com/criador_teste');
  await page.locator('#external-editor-form button[type="submit"]').click();
  await expect(page.locator('.dev-panel')).toContainText('Criador Teste');

  await page.reload();
  await showDiscover(page);
  const card = page.locator('.profile-card').filter({ hasText: 'Criador Teste' });
  await expect(card).toHaveCount(1);
  await expect(card.locator('.card-onlyfans')).toHaveAttribute('href', 'https://onlyfans.com/criador_teste');
  await card.locator('.card-open').click();
  await expect(page.locator('.profile-name-line h1')).toHaveText('Criador Teste');
  await expect(page.locator('.edit-profile-link')).toHaveAttribute('href', 'https://onlyfans.com/criador_teste');
});
