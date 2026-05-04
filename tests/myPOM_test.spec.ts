import { test, expect } from '@playwright/test';
import { MyFormPage } from '../pages/MyFormPage';

test('Кашпуров - успішний вхід через POM', async ({ page }) => {
    const myForm = new MyFormPage(page);

    await myForm.goto();

    await myForm.login('tomsmith', 'SuperSecretPassword!');

    await expect(myForm.messageArea).toContainText('You logged into a secure area!');
});