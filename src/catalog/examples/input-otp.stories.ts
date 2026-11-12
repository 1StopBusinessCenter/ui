import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Example from './input-otp.svelte';
const meta = {
	title: 'Luma/Input Otp',
	component: Example,
	tags: ['autodocs'],
	parameters: {
		docs: {
			description: {
				component:
					'@1sbc/ui/input-otp. Source: https://shadcn-svelte.com/docs/components/input-otp. Figma mapping: docs/design/component-map.json.'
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
