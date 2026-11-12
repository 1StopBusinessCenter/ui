import type { Meta, StoryObj } from '@storybook/svelte-vite';
import ButtonControls from './button-controls.svelte';
const meta = {
	title: 'Design/Button controls',
	component: ButtonControls,
	tags: ['autodocs'],
	args: {
		label: '内容を確認',
		variant: 'default',
		size: 'default',
		disabled: false,
		loading: false
	},
	argTypes: {
		variant: {
			control: 'select',
			options: ['default', 'outline', 'secondary', 'ghost', 'destructive', 'link']
		},
		size: {
			control: 'select',
			options: ['default', 'xs', 'sm', 'lg', 'icon', 'icon-xs', 'icon-sm', 'icon-lg']
		},
		disabled: { control: 'boolean' },
		loading: { control: 'boolean' },
		label: { control: 'text' }
	}
} satisfies Meta<typeof ButtonControls>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };
export const Loading: Story = { args: { loading: true, label: '保存中' } };
