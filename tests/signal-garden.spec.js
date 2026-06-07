import { expect, test } from '@playwright/test';

test('homepage renders delivery spine', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Hermes Signal Control|Signal Garden Lab/ })).toBeVisible();
  await expect(page.getByText('AWS 学习账户作业')).toBeVisible();
  await expect(page.getByText('Delivery Readiness')).toBeVisible();
  await expect(page.getByText('NEEDS ACCOUNT')).toBeVisible();
});

test('all assignment gates are visible', async ({ page }) => {
  await page.goto('/');
  for (const label of ['Design Draft', 'MCP Style Transform', 'Cloud Deploy', 'Automation Report']) {
    await expect(page.getByRole('heading', { name: label })).toBeVisible();
  }
});

test('links expose PRD and test report', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: '查看 PRD' })).toHaveAttribute('href', /\/docs\/PRD\.md$/);
  await page.getByRole('link', { name: '查看测试报告' }).click();
  await expect(page.getByRole('heading', { name: '自动化测试报告' })).toBeVisible();
});

test('style transform toggle works', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Garden' }).click();
  await expect(page.getByRole('heading', { name: 'Signal Garden Lab' })).toBeVisible();
  await page.getByRole('button', { name: 'Hermes' }).click();
  await expect(page.getByRole('heading', { name: 'Hermes Signal Control' })).toBeVisible();
});
