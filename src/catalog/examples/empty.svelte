<!-- Adapted from upstream/docs/empty.md; MIT, see THIRD_PARTY_NOTICES.md. -->
<script lang="ts">
	import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
	import FolderCodeIcon from '@lucide/svelte/icons/folder-code';
	import * as Empty from '#lib/components/ui/empty/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
</script>

<Empty.Root>
	<Empty.Header>
		<Empty.Media variant="icon">
			<FolderCodeIcon />
		</Empty.Media>
		<Empty.Title>No Projects Yet</Empty.Title>
		<Empty.Description>
			You haven't created any projects yet. Get started by creating your first project.
		</Empty.Description>
	</Empty.Header>
	<Empty.Content class="flex-row justify-center gap-2">
		<Button>Create Project</Button>
		<Button variant="outline">Import Project</Button>
	</Empty.Content>
	<Button variant="link" href="#main" class="text-muted-foreground" size="sm">
		Learn More <ArrowUpRightIcon />
	</Button>
</Empty.Root>
