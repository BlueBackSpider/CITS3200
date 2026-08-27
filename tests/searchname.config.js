import { test, expect } from '@playwright/test';

const names = [
    'Mark Meekan',
    'Greg Acciaioli',
    'Hannah Williams',
    'Jan Hemmi',
    'Fraser Bransby',
    'David Haig',
    'Kate Sprogis',
    'Adrian Keating',
    'Brett Gonzalez',
    'Alfredo Marchio'
];

for (const name of names) {
    test(`searches for researcher: ${name}`, async ({ page }) => {
        await page.goto('https://oceans-institute.ickerio.workers.dev/');
        const searchBar = page.locator('input[placeholder="Search..."]');

        await searchBar.fill(name);
        await page.keyboard.press('ArrowDown');
        await page.keyboard.press('Enter');

        await expect(page.locator('h2')).toContainText(name);
    });
}