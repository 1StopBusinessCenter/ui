<script lang="ts">
	import { cn, type WithElementRef } from '../../../utils.js';
	import type { HTMLTableAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		class: className,
		children,
		scrollAreaLabel = 'Table',
		...restProps
	}: WithElementRef<HTMLTableAttributes> & { scrollAreaLabel?: string } = $props();
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex (Scrollable regions need keyboard focus for arrow-key scrolling.) -->
<div
	data-slot="table-container"
	role="region"
	aria-label={scrollAreaLabel}
	tabindex="0"
	class="relative w-full overflow-x-auto outline-none focus-visible:ring-2 focus-visible:ring-ring"
>
	<table
		bind:this={ref}
		data-slot="table"
		class={cn('w-full caption-bottom text-sm', className)}
		{...restProps}
	>
		{@render children?.()}
	</table>
</div>
