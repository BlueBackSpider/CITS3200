// @ts-check
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://oceans-institute.ickerio.workers.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Oceans Institute Research Visualiser/);
});

test('tag search 1: Julian Partridge Julian', async ({ page }) => {
  await page.goto('https://oceans-institute.ickerio.workers.dev/');
  await page.getByPlaceholder('Search...').click();
  await page.getByPlaceholder('Search...').fill('marine');
  await page.getByRole('button', { name: 'Add tag: Marine Genomics' }).click();
  await page.getByRole('textbox', { name: 'Search...' }).click();
  await page.getByRole('textbox', { name: 'Search...' }).fill('oceano');
  await page.getByRole('button', { name: 'Add tag: Oceanography' }).click();
  await page.getByRole('textbox', { name: 'Search...' }).click();
  await page.getByRole('textbox', { name: 'Search...' }).fill('marine');
  await page.getByRole('button', { name: 'Add tag: Marine biodiversity' }).click();
  await page.getByRole('button', { name: 'Julian Partridge Julian' }).click();
  await page.getByRole('button', { name: 'Close' }).click()
});

test('tag search 2: Marine Geoscience Description', async ({ page }) => {
  await page.goto('https://oceans-institute.ickerio.workers.dev/');
  await page.locator('#layer11').hover();
  await page.locator('text=Seafloor geology, sedimentology and plate tectonics, including coastal geomorphology and past climate archives.' );
});

test('tag search 3: Anna Cresswell', async ({ page }) => {
  await page.goto('https://oceans-institute.ickerio.workers.dev/');
  await page.getByPlaceholder('Search...').click();
  await page.getByPlaceholder('Search...').fill('marine');
  await page.getByPlaceholder('Search...').press('ArrowDown');
  await page.getByPlaceholder('Search...').press('ArrowDown');
  await page.getByPlaceholder('Search...').press('ArrowDown');
  await page.getByPlaceholder('Search...').press('Enter');
  await page.getByRole('textbox', { name: 'Search...' }).fill('marine bio');
  await page.getByRole('button', { name: 'Add tag: Marine biodiversity', exact: true }).click();
  await page.getByRole('textbox', { name: 'Search...' }).click();
  await page.getByRole('textbox', { name: 'Search...' }).fill('conservation');
  await page.getByRole('button', { name: 'Add tag: Conservation planning and ecosystem restoration' }).click();
  await page.getByRole('button', { name: 'Anna Cresswell Anna Cresswell' }).click()
});

test('tag search 4: No Result by tag search', async ({ page }) => {
  await page.goto('https://oceans-institute.ickerio.workers.dev/');
  await page.getByPlaceholder('Search...').click();
  await page.getByPlaceholder('Search...').fill('archaeology and cultural heritage');
  await page.getByPlaceholder('Search...').press('Enter');
  await page.getByRole('textbox', { name: 'Search...' }).fill('marine genomics');
  await page.getByRole('textbox', { name: 'Search...' }).press('Enter');
});

test('tag search 5: No Result by character hover', async ({ page }) => {
  await page.goto('https://oceans-institute.ickerio.workers.dev/');
  await page.locator('#g223').hover();
  await page.getByPlaceholder('Search...').click();
  await expect(page.getByPlaceholder('Search...')).toHaveValue('');
});

test('tag search 6: Malcolm McCulloch', async ({ page }) => {
  await page.goto('https://oceans-institute.ickerio.workers.dev/');
  await page.locator('label').click();
  await page.getByPlaceholder('Search...').click();
  await page.getByPlaceholder('Search...').fill('conser');
  await page.getByPlaceholder('Search...').press('ArrowDown');
  await page.getByPlaceholder('Search...').press('Enter');
  await page.getByRole('textbox', { name: 'Search...' }).fill('ocean');
  await page.getByRole('textbox', { name: 'Search...' }).press('ArrowDown');
  await page.getByRole('textbox', { name: 'Search...' }).press('Enter');
  await page.getByRole('textbox', { name: 'Search...' }).fill('marine geosci');
  await page.getByRole('textbox', { name: 'Search...' }).press('Enter');
  await page.getByRole('button', { name: 'Malcolm McCulloch Malcolm' }).click();
});

test('tag search 7: Jade Lindley by character click', async ({ page }) => {
  await page.goto('https://oceans-institute.ickerio.workers.dev/');
  await page.locator('#layer13').click();
  await page.getByRole('textbox', { name: 'Search...' }).click();
  await page.getByRole('button', { name: 'Jade Lindley Jade Lindley' }).click();
});

test('tag search 8: Conleth O\'Loughlin by one tag', async ({ page }) => {
  await page.goto('https://oceans-institute.ickerio.workers.dev/');
  await page.getByPlaceholder('Search...').click();
  await page.getByPlaceholder('Search...').fill('marine');
  await page.getByRole('button', { name: 'Add tag: Marine geoscience' }).click();
  await page.getByRole('button', { name: 'Conleth O\'Loughlin Conleth O\'' }).click();
});

test('tag search 9: Anna Faber by one character hover', async ({ page }) => {
  await page.goto('https://oceans-institute.ickerio.workers.dev/');
  await page.locator('#path38').click();
  await page.getByRole('textbox', { name: 'Search...' }).click();
  await page.getByRole('button', { name: 'Anna Faber Anna Faber Marine' }).click();
});

test('tag search 10: Dirima Cuthberth, search all 3 tags', async ({ page }) => {
  await page.goto('https://oceans-institute.ickerio.workers.dev/');
  await page.getByPlaceholder('Search...').click();
  await page.getByPlaceholder('Search...').fill('dirima cuthbert');
  await page.getByRole('button', { name: 'Dirima Cuthbert'});
  await page.getByRole('button', { name: 'Archaeology and Cultural Heritage'});
  await page.getByRole('button', { name: 'Conservation Planning and Ecosystem Restoration'});
  await page.getByRole('button', { name: 'Environmental and Human Geography'});
});