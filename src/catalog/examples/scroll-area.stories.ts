import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Example from './scroll-area.svelte';
const meta = {
	title: 'Luma/Scroll Area',
	component: Example,
	tags: ['autodocs'],
	parameters: {
		docs: {
			description: {
				component:
					'@1sbc/ui/scroll-area. Source: https://shadcn-svelte.com/docs/components/scroll-area. Figma mapping: docs/design/component-map.json.'
			}
		}
	}
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Dark: Story = { globals: { mode: 'dark' } };
export const ERP: Story = { globals: { brand: 'erp' } };
export const ERPDark: Story = { globals: { brand: 'erp', mode: 'dark' } };
