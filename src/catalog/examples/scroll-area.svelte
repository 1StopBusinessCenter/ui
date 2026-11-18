<!-- Adapted from upstream/docs/scroll-area.md; MIT, see THIRD_PARTY_NOTICES.md. -->
<script lang="ts">
	import { ScrollArea } from '#lib/components/ui/scroll-area/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
	const tags = Array.from({ length: 50 }).map((_, i, a) => `v1.2.0-beta.${a.length - i}`);
</script>

<ScrollArea class="h-72 w-48 rounded-md border">
	<div class="p-4">
		<!-- svelte-ignore a11y_no_noninteractive_tabindex (The heading is the keyboard entry point into the scroll area.) -->
		<h4 class="mb-4 text-sm leading-none font-medium" tabindex="0">Tags</h4>
		{#each tags as tag (tag)}
			<div class="text-sm">
				{tag}
			</div>
			<Separator class="my-2" />
		{/each}
	</div>
</ScrollArea>
