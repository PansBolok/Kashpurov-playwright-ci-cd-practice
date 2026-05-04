import { test, expect } from '@playwright/test';

test('Мій перший сценарій навігації та пошуку', async ({ page }) => {

    await page.goto('https://uk.legacy.reactjs.org/');

    const searchById = page.locator('#algolia-doc-search');
    const searchByRole = page.getByRole('combobox', { name: 'Пошук документів' });

    await expect(searchById).toBeVisible();
    await expect(searchByRole).toBeVisible();

    await searchByRole.fill('Playwright automation');

    await page.screenshot({ path: 'custom_screenshot.png' });

    await searchByRole.press('Enter');
});