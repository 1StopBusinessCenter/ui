<!-- Adapted from upstream/docs/button.md; MIT, see THIRD_PARTY_NOTICES.md. -->
<script lang="ts">
	import ArrowUpIcon from '@lucide/svelte/icons/arrow-up';
	import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex flex-wrap items-center gap-2 md:flex-row">
	<Button>Default</Button>
	<Button variant="outline">Outline</Button>
	<Button variant="contrast">Contrast</Button>
	<Button size="xl">Primary CTA</Button>
	<Button variant="outline" size="icon" aria-label="Submit">
		<ArrowUpIcon />
	</Button>
</div>
