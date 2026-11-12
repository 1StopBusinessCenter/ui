<script lang="ts">
	import { Button, type ButtonProps } from '#lib/components/ui/button/index.js';
	import CheckIcon from '@lucide/svelte/icons/check';
	import { Spinner } from '#lib/components/ui/spinner/index.js';
	let {
		label = '内容を確認',
		variant = 'default',
		size = 'default',
		disabled = false,
		loading = false
	}: {
		label?: string;
		variant?: ButtonProps['variant'];
		size?: ButtonProps['size'];
		disabled?: boolean;
		loading?: boolean;
	} = $props();
</script>

<Button
	{variant}
	{size}
	disabled={disabled || loading}
	aria-busy={loading}
	aria-label={size?.startsWith('icon') ? label : undefined}
>
	{#if loading}<Spinner data-icon="inline-start" />{:else if size?.startsWith('icon')}<CheckIcon
		/>{/if}{#if !size?.startsWith('icon')}{label}{/if}
</Button>
