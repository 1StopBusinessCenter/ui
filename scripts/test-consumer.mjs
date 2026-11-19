import {
	mkdtempSync,
	cpSync,
	copyFileSync,
	readFileSync,
	readdirSync,
	writeFileSync
} from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve, join, extname } from 'node:path';
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { chromium, expect } from '@playwright/test';
import assert from 'node:assert/strict';
const root = process.cwd();
const tokens = JSON.parse(readFileSync('src/lib/tokens.json', 'utf8'));
const primaryRgb =
	'rgb(' +
	tokens.erp.light.primary.$value.components.map((n) => Math.round(n * 255)).join(', ') +
	')';
const work = mkdtempSync(join(tmpdir(), '1sbc-ui-consumers-'));
const run = (args, cwd) =>
	execFileSync('pnpm', args, {
		cwd,
		stdio: 'inherit',
		env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' }
	});
run(['pack', '--pack-destination', work], root);
const tarball = join(
	work,
	readdirSync(work).find((n) => n.endsWith('.tgz'))
);
const browser = await chromium.launch();
try {
	for (const framework of ['sveltekit', 'astro']) {
		const dir = join(work, framework);
		cpSync(`tests/fixtures/${framework}`, dir, { recursive: true });
		copyFileSync(tarball, join(dir, 'ui.tgz'));
		copyFileSync('tests/fixtures/Sample.svelte', join(dir, 'src/Sample.svelte'));
		writeFileSync(
			join(dir, 'src/app.css'),
			"@import 'tailwindcss';\n@import '@1sbc/ui/theme.css';\n"
		);
		writeFileSync(join(dir, 'pnpm-workspace.yaml'), 'allowBuilds:\n  esbuild: true\n');
		run(['install', '--ignore-scripts'], dir);
		for (const dep of [
			'layerchart',
			'embla-carousel-svelte',
			'formsnap',
			'mode-watcher',
			'sveltekit-superforms',
			'shiki'
		])
			assert.equal(
				readdirSync(join(dir, 'node_modules')).includes(dep),
				false,
				`Unexpected optional peer ${dep}`
			);
		if (framework === 'sveltekit') run(['check'], dir);
		run(['build'], dir);
		const out = join(dir, framework === 'sveltekit' ? 'build' : 'dist');
		const html = readFileSync(join(out, 'index.html'), 'utf8');
		assert.ok(html.includes('パッケージ利用テスト'));
		assert.ok(html.includes('カウント 0'));
		const server = createServer((req, res) => {
			try {
				const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
				const file = resolve(out, '.' + (pathname === '/' ? '/index.html' : pathname));
				if (!file.startsWith(out + '/')) {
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
		const page = await browser.newPage({ reducedMotion: 'reduce' });
		const errors = [];
		page.on('pageerror', (e) => errors.push(e.message));
		try {
			await page.goto(`http://127.0.0.1:${server.address().port}`);
			await page.getByRole('button', { name: 'カウント 0' }).click();
			await page.getByRole('button', { name: 'カウント 1' }).waitFor();
			await page.mouse.move(0, 0);
			await expect(page.getByRole('button', { name: 'カウント 1' })).toHaveCSS(
				'background-color',
				primaryRgb
			);
			await page.getByRole('button', { name: '入力を開く' }).click();
			await page.getByRole('dialog').waitFor();
			await page.locator('html').evaluate((el) => el.classList.add('dark'));
			const inherited = await page
				.getByRole('dialog')
				.evaluate((el) => getComputedStyle(el).getPropertyValue('--primary').trim());
			assert.equal(inherited, tokens.erp.dark.primary.$value.hex);
			await page.keyboard.press('Escape');
			if (framework === 'sveltekit') {
				await expect(page.getByRole('dialog')).toBeHidden();
				await page.getByRole('button', { name: '顧客', exact: true }).hover();
				const sidebarTooltip = page.locator('[data-slot="tooltip-content"]');
				await expect(sidebarTooltip).toBeVisible();
				await expect(sidebarTooltip).toHaveText('顧客管理');
				const sidebarTrigger = page.getByRole('button', { name: 'Toggle Sidebar' });
				await sidebarTrigger.press('Enter');
				await page.getByRole('button', { name: '顧客', exact: true }).hover();
				await expect(sidebarTooltip).toHaveCount(0);
				await sidebarTrigger.press('Enter');
				await page.getByRole('button', { name: '顧客', exact: true }).hover();
				await expect(sidebarTooltip).toBeVisible();
				await page.setViewportSize({ width: 390, height: 844 });
				await sidebarTrigger.click();
				const mobileMenu = page.getByRole('dialog', { name: '業務メニュー' });
				await expect(mobileMenu).toBeVisible();
				await expect(mobileMenu).toHaveAccessibleDescription('業務画面へ移動します。');
				await mobileMenu.getByRole('button', { name: '顧客', exact: true }).hover();
				await expect(sidebarTooltip).toHaveCount(0);
				await page.keyboard.press('Escape');
				await expect(mobileMenu).toBeHidden();
				const nativeSelect = page.getByRole('combobox', { name: '表示する顧客' });
				await nativeSelect.selectOption('active');
				await expect(nativeSelect).toHaveValue('active');
				const horizontal = page.getByTestId('horizontal-tabs');
				await expect(horizontal).toHaveCSS('flex-direction', 'column');
				await expect(page.getByTestId('vertical-tabs').getByRole('tablist')).toHaveCSS(
					'flex-direction',
					'column'
				);
				const first = horizontal.getByRole('tab', { name: '顧客情報' });
				const second = horizontal.getByRole('tab', { name: '契約情報' });
				await expect(first).toHaveAttribute('data-state', 'active');
				await expect(first).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
				await expect(second).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
				await second.click();
				await expect(second).toHaveAttribute('data-state', 'active');
				await expect(second).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
			}
			assert.deepEqual(errors, []);
			console.log(
				`${framework}: packed dependency, SSR, hydration, CSS scanning and portaled theme passed.`
			);
		} finally {
			await page.close();
			await new Promise((r) => server.close(r));
		}
	}
} finally {
	await browser.close();
	console.log(`Consumer evidence: ${work}`);
}
