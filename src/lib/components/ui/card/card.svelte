<script lang="ts" module>
	import { type VariantProps, tv } from 'tailwind-variants';

	export const cardVariants = tv({
		base: 'text-card-foreground gap-(--card-spacing) overflow-hidden rounded-4xl py-(--card-spacing) text-sm [--card-spacing:--spacing(6)] has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(4)] *:[img:first-child]:rounded-t-4xl *:[img:last-child]:rounded-b-4xl group/card flex flex-col',
		variants: {
			variant: {
				default: 'bg-card shadow-md ring-1 ring-foreground/5 dark:ring-foreground/10',
				outline: 'border border-border bg-card shadow-none ring-0',
				muted: 'border border-border/60 bg-muted/50 shadow-none ring-0'
			}
		},
		defaultVariants: {
			variant: 'default'
		}
	});

	export type CardVariant = VariantProps<typeof cardVariants>['variant'];
</script>

<script lang="ts">
	import { cn, type WithElementRef } from '../../../utils.js';
	import type { HTMLAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		class: className,
		children,
		size = 'default',
		variant = 'default',
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		size?: 'default' | 'sm';
		variant?: CardVariant;
	} = $props();
</script>

<div
	bind:this={ref}
	data-slot="card"
	data-size={size}
	data-variant={variant}
	class={cn(cardVariants({ variant }), className)}
	{...restProps}
>
	{@render children?.()}
</div>
