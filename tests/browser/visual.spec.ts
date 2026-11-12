import { test, expect } from '@playwright/test';
import manifest from '../../src/catalog/manifest.json' with { type: 'json' };
for (const brand of ['1sbc', 'erp'])
	for (const mode of ['light', 'dark'])
		for (const item of manifest) {
			test(`${item.name} ${brand} ${mode}`, async ({ page }) => {
				await page.clock.setFixedTime(new Date('2026-11-12T03:00:00Z'));
				await page.goto(`/components/${item.name}?theme=${brand}&mode=${mode}`);
				await expect(page.locator('html')).toHaveAttribute('data-catalog-ready', 'true');
				await page.evaluate(() => document.fonts.ready);
				await expect(page.getByTestId('component-preview')).toHaveScreenshot(
					`${item.name}-${brand}-${mode}.png`
				);
			});
		}
