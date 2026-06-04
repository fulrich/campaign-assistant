import { expect, test } from '@playwright/test';

test('planner opens in no-vault setup state', async ({ page }) => {
  await page.goto('/planner');

  await expect(page.getByRole('heading', { name: 'Session planner' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Configure your local vault' })).toBeVisible();
  await expect(page.getByText('No vault configured yet')).toBeVisible();
  await expect(page.getByLabel('Vault path')).toBeDisabled();
});
