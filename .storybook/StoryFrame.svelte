<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Toaster } from '#lib/components/ui/sonner/index.js';
	let { children, mode = 'light' }: { children?: Snippet; mode?: 'light' | 'dark' } = $props();
</script>

<div data-story-ready class="p-4">{@render children?.()}</div>
<Toaster theme={mode} />
