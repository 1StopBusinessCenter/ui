import type { Meta, StoryObj } from '@storybook/svelte-vite';
import States from './states.svelte';
const meta = { title: 'Design/States', component: States, tags: ['autodocs'] } satisfies Meta<
	typeof States
>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Dark: Story = { globals: { mode: 'dark' } };
export const ERP: Story = { globals: { brand: 'erp' } };
export const ERPDark: Story = { globals: { brand: 'erp', mode: 'dark' } };
