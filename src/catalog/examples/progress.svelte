<!-- Adapted from upstream/docs/progress.md; MIT, see THIRD_PARTY_NOTICES.md. -->
<script lang="ts">
	import { onMount } from 'svelte';
	import { Progress } from '#lib/components/ui/progress/index.js';
	let value = $state(13);
	onMount(() => {
		const timer = setTimeout(() => (value = 66), 500);
		return () => clearTimeout(timer);
	});
</script>

<Progress aria-label="Upload progress" {value} max={100} class="w-[60%]" />
