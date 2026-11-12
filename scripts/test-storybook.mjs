import { readFileSync } from 'node:fs';
import { resolve, extname } from 'node:path';
import { createServer } from 'node:http';
import { chromium, expect } from '@playwright/test';
const root = resolve('storybook-static');
const manifest = JSON.parse(readFileSync('src/catalog/manifest.json', 'utf8'));
const server = createServer((req, res) => {
	try {
		const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
		const file = resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
		if (!file.startsWith(root + '/')) {
			res.writeHead(403).end();
			return;
		}
		res.setHeader(
			'Content-Type',
			{
				'.js': 'text/javascript',
				'.mjs': 'text/javascript',
				'.css': 'text/css',
				'.svg': 'image/svg+xml',
				'.json': 'application/json',
				'.woff2': 'font/woff2',
				'.html': 'text/html',
				'.png': 'image/png'
			}[extname(file)] ?? 'application/octet-stream'
		);
		res.end(readFileSync(file));
	} catch {
		res.writeHead(404).end();
	}
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch();
try {
	const page = await browser.newPage({ reducedMotion: 'reduce' });
	let errors = [];
	page.on('pageerror', (e) => errors.push(e.message));
	for (const item of manifest) {
		errors = [];
		const id = `${item.kind === 'recipe' ? 'recipes' : 'luma'}-${item.name}--default`;
		await page.goto(`${url}/iframe.html?id=${id}&viewMode=story`);
		await expect(page.locator('[data-story-ready] > *').first()).toBeVisible();
		expect(errors, `${id}: runtime errors`).toEqual([]);
	}
	for (const brand of ['1sbc', 'erp'])
		for (const mode of ['light', 'dark']) {
			await page.goto(
				`${url}/iframe.html?id=luma-button--default&viewMode=story&globals=brand:${brand};mode:${mode}`
			);
			await expect(page.locator('[data-story-ready]')).toBeVisible();
			await expect(page.locator('html')).toHaveAttribute('data-ui-theme', brand);
			expect(await page.locator('html').evaluate((el) => el.classList.contains('dark'))).toBe(
				mode === 'dark'
			);
		}
	await page.goto(`${url}/iframe.html?id=luma-sonner--default&viewMode=story`);
	await page.getByRole('button', { name: 'Show Toast' }).click();
	await expect(page.getByText('Event has been created')).toBeVisible();
	console.log(
		`${manifest.length} Storybook defaults render; four theme globals and toast interaction pass.`
	);
} finally {
	await browser.close();
	await new Promise((r) => server.close(r));
}
