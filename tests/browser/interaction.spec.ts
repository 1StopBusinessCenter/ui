import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
async function visit(page: Page, path: string) {
	await page.goto(path);
	await expect(page.locator('html')).toHaveAttribute('data-catalog-ready', 'true');
}
test('dialog: keyboard open, focus containment, escape and return focus', async ({ page }) => {
	await visit(page, '/components/dialog');
	const trigger = page.getByRole('button', { name: 'Open Dialog' });
	await trigger.focus();
	await page.keyboard.press('Enter');
	const dialog = page.getByRole('dialog');
	await expect(dialog).toBeVisible();
	await expect(dialog.getByLabel('Name', { exact: true })).toBeFocused();
	await page.keyboard.press('Shift+Tab');
	expect(await dialog.evaluate((el) => el.contains(document.activeElement))).toBe(true);
	const results = await new AxeBuilder({ page })
		.withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
		.analyze();
	expect(results.violations).toEqual([]);
	await page.keyboard.press('Escape');
	await expect(dialog).toBeHidden();
	await expect(trigger).toBeFocused();
});
test('select: keyboard chooses an option', async ({ page }) => {
	await visit(page, '/components/select');
	const trigger = page.getByTestId('component-preview').getByRole('combobox');
	await trigger.focus();
	await page.keyboard.press('Enter');
	await expect(page.getByRole('listbox')).toBeVisible();
	await page.keyboard.press('Home');
	await expect(page.getByRole('option', { name: 'Apple', exact: true })).toHaveAttribute(
		'data-highlighted',
		''
	);
	await page.keyboard.press('Enter');
	await expect(trigger).toContainText('Apple');
});
test('combobox: search, choose and restore focus', async ({ page }) => {
	await visit(page, '/components/combobox');
	const trigger = page.getByTestId('component-preview').getByRole('combobox');
	await trigger.click();
	await page.getByPlaceholder('Search framework...').fill('Svelte');
	await page.getByRole('option', { name: 'SvelteKit' }).click();
	await expect(trigger).toContainText('SvelteKit');
	await expect(trigger).toBeFocused();
});
test('table: filter, empty state and sort', async ({ page }) => {
	await visit(page, '/components/data-table');
	await page.getByLabel('顧客名で絞り込み').fill('青山');
	await expect(page.getByRole('cell', { name: '青山サンプル株式会社' })).toBeVisible();
	await expect(page.getByRole('cell', { name: '銀座サンプル合同会社' })).toHaveCount(0);
	await page.getByLabel('顧客名で絞り込み').fill('存在しない');
	await expect(page.getByText('一致する顧客がありません。')).toBeVisible();
	await page.getByLabel('顧客名で絞り込み').fill('');
	await page.getByRole('button', { name: '請求額で並べ替え' }).click();
	await expect(page.locator('tbody tr').first()).toContainText('銀座');
});
test('theme changes reach portaled overlays', async ({ page }) => {
	await visit(page, '/components/dialog?theme=erp&mode=dark');
	await expect(page.locator('html')).toHaveAttribute('data-catalog-ready', 'true');
	await page.getByRole('button', { name: 'Open Dialog' }).click();
	const dialog = page.getByRole('dialog');
	await expect(dialog).toBeVisible();
	expect(
		await dialog.evaluate((el) => getComputedStyle(el).getPropertyValue('--primary').trim())
	).toBe('#82c3ff');
});

test('disabled, invalid, read-only and saving states', async ({ page }) => {
	await visit(page, '/states');
	await expect(page.getByLabel('管理番号')).toBeDisabled();
	await expect(page.getByLabel('顧客番号')).toHaveAttribute('readonly', '');
	await expect(page.getByLabel('メールアドレス')).toHaveAttribute('aria-invalid', 'true');
	await expect(page.getByRole('link', { name: '無効なリンク' })).not.toHaveAttribute('href');
	await expect(page.getByRole('link', { name: '無効なリンク' })).toBeDisabled();
	await page.getByRole('button', { name: '保存する', exact: true }).click();
	await expect(page.getByRole('button', { name: '保存中' })).toBeDisabled();
	await expect(page.getByRole('status').filter({ hasText: '保存しました。' })).toBeVisible();
	const results = await new AxeBuilder({ page })
		.withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
		.analyze();
	expect(results.violations).toEqual([]);
});
test('slider: keyboard changes the value', async ({ page }) => {
	await visit(page, '/components/slider');
	const slider = page.getByRole('slider');
	await slider.focus();
	await page.keyboard.press('ArrowRight');
	await expect(slider).toHaveAttribute('aria-valuenow', '76');
});

for (const [name, slot, focusSlot] of [
	['table', 'table-container', 'table'],
	['attachment', 'attachment-group', 'attachment-group']
]) {
	test(`${name}: horizontal content can be scrolled by keyboard`, async ({ page }) => {
		await page.setViewportSize({ width: 390, height: 844 });
		await visit(page, `/components/${name}`);
		await expect(page.locator('html')).toHaveAttribute('data-catalog-ready', 'true');
		const region = page.locator(`[data-slot="${slot}"]`);
		await page.locator(`[data-slot="${focusSlot}"]`).focus();
		await page.keyboard.press('ArrowRight');
		await expect.poll(() => region.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
	});
}
