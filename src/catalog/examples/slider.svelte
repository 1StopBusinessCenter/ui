<!-- Adapted from upstream/docs/slider.md; MIT, see THIRD_PARTY_NOTICES.md. -->
<script lang="ts">
	import { Slider } from '#lib/components/ui/slider/index.js';
	let value = $state(75);
</script>

<Slider
	thumbLabel="Volume"
	type="single"
	bind:value
	max={100}
	step={1}
	class="mx-auto w-full max-w-xs"
/>
