<script lang="ts">
	import { cn, type WithElementRef } from '../../../utils.js';
	import type { HTMLAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex (Scrollable regions need keyboard focus for arrow-key scrolling.) -->
<div
	bind:this={ref}
	data-slot="attachment-group"
	role="region"
	aria-label="Attachments"
	tabindex="0"
	class={cn(
		'outline-none focus-visible:ring-2 focus-visible:ring-ring gap-3 scroll-px-1 py-1 flex min-w-0 scroll-fade-x snap-x snap-mandatory scrollbar-none overflow-x-auto overscroll-x-contain *:data-[slot=attachment]:flex-none *:data-[slot=attachment]:snap-start',
		className
	)}
	{...restProps}
>
	{@render children?.()}
</div>
