import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Home from './home.svelte';
const meta = {
	title: 'Portal/Home',
	component: Home,
	tags: ['autodocs'],
	parameters: {
		layout: 'fullscreen',
		docs: {
			description: {
				component:
					'会員ポータル「ホーム」のフルページ見本。ダミーデータのみで、通信・認証・ERP連携は含みません。Sidebar / Breadcrumb / Card / Badge / Button / Carousel を組み合わせています。'
			}
		}
	}
} satisfies Meta<typeof Home>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Dark: Story = { globals: { mode: 'dark' } };
export const ERP: Story = { globals: { brand: 'erp' } };
export const ERPDark: Story = { globals: { brand: 'erp', mode: 'dark' } };
