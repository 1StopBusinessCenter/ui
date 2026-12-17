import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Page from './services-page.svelte';
const meta = {
	title: 'Portal/Services',
	component: Page,
	tags: ['autodocs'],
	parameters: {
		layout: 'fullscreen',
		docs: {
			description: {
				component:
					'会員ポータル「サービス」（サービス一覧）のフルページ見本。ご利用いただけるサービスと、近日公開のサービスに分けて並べます。ダミーデータのみで、通信・認証は含みません。'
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
