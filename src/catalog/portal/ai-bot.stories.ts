import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Page from './ai-bot-page.svelte';
const meta = {
	title: 'Portal/AI Bot',
	component: Page,
	tags: ['autodocs'],
	parameters: {
		layout: 'fullscreen',
		docs: {
			description: {
				component:
					'会員ポータル「ワンストップAIボット」（サービス詳細）のフルページ見本。ダミーデータのみで、通信・認証・申し込みは含みません。'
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
