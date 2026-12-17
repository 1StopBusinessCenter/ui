import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Page from './recommendations-page.svelte';
const meta = {
	title: 'Portal/Recommendations',
	component: Page,
	tags: ['autodocs'],
	parameters: {
		layout: 'fullscreen',
		docs: {
			description: {
				component:
					'会員ポータル「おすすめ情報」のフルページ見本（見出し「おすすめ情報」＞「会員向けおすすめ」）。ダミーデータのみで、通信・認証は含みません。画像は色面で代用しています。'
			}
		}
	}
} satisfies Meta<typeof Page>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Dark: Story = { globals: { mode: 'dark' } };
export const ERP: Story = { globals: { brand: 'erp' } };
export const ERPDark: Story = { globals: { brand: 'erp', mode: 'dark' } };
