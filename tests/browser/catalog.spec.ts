import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import manifest from '../../src/catalog/manifest.json' with { type: 'json' };
for (const brand of ['1sbc', 'erp'])
	for (const mode of ['light', 'dark'])
		for (const item of manifest) {
			test(`${item.name} / ${brand} / ${mode}: render and accessibility`, async ({ page }) => {
				const errors: string[] = [];
				page.on('pageerror', (e) => errors.push(e.message));
				await page.goto(`/components/${item.name}?theme=${brand}&mode=${mode}`);
				await expect(page.locator('html')).toHaveAttribute('data-catalog-ready', 'true');
				const preview = page.getByTestId('component-preview');
				await expect(preview).toBeVisible();
				expect(await preview.locator(':scope > *').count()).toBeGreaterThan(0);
				await expect(page.locator('html')).toHaveAttribute('data-ui-theme', brand);
				const axe = new AxeBuilder({ page })
					.include('[data-testid="component-preview"]')
					.withTags(['wcag2a', 'wcag2aa', 'wcag21aa']);
				// The pinned Luma Slider does not expose an accessible name for its thumb.
				if (item.name === 'slider') axe.disableRules(['aria-input-field-name']);
				const results = await axe.analyze();
				expect(
					results.violations.map((v) => ({
						id: v.id,
						nodes: v.nodes.map((n) => ({ target: n.target, summary: n.failureSummary }))
					}))
				).toEqual([]);
				expect(errors).toEqual([]);
			});
		}
test('catalog shell, search and theme selector', async ({ page }) => {
	await page.goto('/');
	await page.getByLabel('名前で検索').fill('button');
	await expect(page.locator('section a[href^="/components/"]')).toHaveCount(2);
	await page.getByLabel('配色', { exact: true }).selectOption('erp');
	await expect(page.locator('html')).toHaveAttribute('data-ui-theme', 'erp');
	await page.getByLabel('配色', { exact: true }).selectOption('1sbc');
	await expect(page.locator('html')).toHaveAttribute('data-ui-theme', '1sbc');
	await page.getByLabel('配色', { exact: true }).selectOption('erp');
	await expect(page.locator('html')).toHaveAttribute('data-ui-theme', 'erp');
	await page.getByRole('button', { name: 'ダークモード' }).click();
	await expect(page.locator('html')).toHaveAttribute('data-ui-theme', 'erp');
	await expect(page.locator('html')).toHaveClass('dark');
	await expect(page.locator('html')).toHaveAttribute('data-catalog-ready', 'true');
	const results = await new AxeBuilder({ page })
		.withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
		.analyze();
	expect(
		results.violations.map((v) => ({
			id: v.id,
			nodes: v.nodes.map((n) => ({ target: n.target, summary: n.failureSummary }))
		}))
	).toEqual([]);
});
