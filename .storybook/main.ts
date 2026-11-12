import type { StorybookConfig } from '@storybook/svelte-vite';
const config: StorybookConfig = {
	stories: ['../src/catalog/**/*.stories.ts'],
	framework: '@storybook/sveltekit',
	core: {
		builder: {
			name: '@storybook/builder-vite',
			options: { viteConfigPath: '.storybook/vite.config.ts' }
		},
		disableTelemetry: true
	},
	addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
	staticDirs: ['../static']
};
export default config;
