const { test, expect } = require('@playwright/test');

test('carrega a vitrine e filtra perfis', async ({ page }) => {
  await page.goto('./');
  await expect(page).toHaveTitle(/onlyfans/i);
  await expect(page.locator('.profile-card')).toHaveCount(6);
  await page.locator('#profile-search').fill('Luna');
  await expect(page.locator('.profile-card')).toHaveCount(1);
  await expect(page.locator('.profile-card h3')).toHaveText('Luna');
});

test('edita perfil e mantém dados após recarregar', async ({ page }) => {
  await page.goto('./');
  await page.locator('[data-action="open-dev"]').first().click();
  await page.locator('[data-action="edit-profile"][data-id="luna"]').click();
  await page.locator('#profile-name').fill('Luna Editada');
  await page.locator('#profile-price').fill('19.90');
  await page.locator('#profile-editor-form button[type="submit"]').click();
  await expect(page.locator('.profile-card h3').first()).toHaveText('Luna Editada');
  await page.reload();
  await expect(page.locator('.profile-card h3').first()).toHaveText('Luna Editada');
});

test('simula assinatura mensal e registra em Meus planos', async ({ page }) => {
  await page.goto('./');
  await page.locator('.profile-card').first().click();
  await page.locator('[data-action="start-plan"]').click();
  await page.locator('#checkout-name').fill('Cliente Teste');
  await page.locator('#checkout-email').fill('teste@example.com');
  await page.locator('#demo-checkout-form button[type="submit"]').click();
  await expect(page.getByText('Assinatura simulada')).toBeVisible();
  await page.getByRole('button', { name: 'Ver meus planos' }).click();
  await expect(page.getByText('Cliente Teste')).toBeVisible();
});

test('abre editor acima do painel de desenvolvedor', async ({ page }) => {
  await page.goto('./');
  await page.locator('[data-action="open-dev"]').first().click();
  await page.locator('[data-action="edit-profile"][data-id="luna"]').click();
  const modal = page.locator('.modal-overlay');
  const dev = page.locator('.dev-overlay');
  await expect(modal).toBeVisible();
  await expect(dev).toBeVisible();
  const modalZ = await modal.evaluate((element) => Number(getComputedStyle(element).zIndex));
  const devZ = await dev.evaluate((element) => Number(getComputedStyle(element).zIndex));
  expect(modalZ).toBeGreaterThan(devZ);
});
