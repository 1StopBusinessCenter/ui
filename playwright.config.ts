import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
	testDir: './tests/browser',
	fullyParallel: true,
	workers: process.env.CI ? 2 : 4,
	timeout: 30000,
	expect: { timeout: 5000, toHaveScreenshot: { animations: 'disabled', maxDiffPixelRatio: 0.002 } },
	reporter: [['list'], ['html', { open: 'never' }]],
	use: {
		baseURL: 'http://127.0.0.1:4173',
		trace: 'retain-on-failure',
		locale: 'ja-JP',
		timezoneId: 'Asia/Tokyo',
		reducedMotion: 'reduce'
	},
	webServer: {
		command: 'pnpm exec vite preview --host 127.0.0.1 --port 4173',
		url: 'http://127.0.0.1:4173',
		reuseExistingServer: false
	},
	projects: [
		{ name: 'desktop', use: { ...devices['Desktop Chrome'] }, testIgnore: /visual/ },
		{
			name: 'mobile',
			use: { ...devices['iPhone 13'], defaultBrowserType: 'chromium' },
			testIgnore: /visual/
		},
		{
			name: 'visual',
			use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 900 } },
			testMatch: /visual/
		}
	]
});
