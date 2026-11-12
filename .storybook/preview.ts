import type { Preview } from '@storybook/svelte-vite';
import '../src/catalog/catalog.css';
import StoryFrame from './StoryFrame.svelte';
const preview: Preview = {
	globalTypes: {
		brand: {
			description: 'アプリの配色',
			toolbar: {
				icon: 'paintbrush',
				items: [
					{ value: '1sbc', title: '1SBC オレンジ' },
					{ value: 'erp', title: 'ERP 補色ブルー' }
				]
			}
		},
		mode: { description: '明暗', toolbar: { icon: 'circlehollow', items: ['light', 'dark'] } }
	},
	initialGlobals: { brand: '1sbc', mode: 'light' },
	decorators: [
		(story, context) => {
			if (typeof document !== 'undefined') {
				document.documentElement.dataset.uiTheme = context.globals.brand;
				document.documentElement.classList.toggle('dark', context.globals.mode === 'dark');
			}
			return { Component: StoryFrame, props: { mode: context.globals.mode } };
		}
	],
	parameters: { layout: 'padded', a11y: { test: 'error' }, controls: { expanded: true } }
};
export default preview;
