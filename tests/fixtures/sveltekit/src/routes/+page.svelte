<script lang="ts">
	import '../app.css';
	import Sample from '../Sample.svelte';
	import * as Sidebar from '@1sbc/ui/sidebar';
</script>

<Sidebar.Provider open={false}>
	<Sidebar.Root collapsible="icon">
		<Sidebar.Menu>
			<Sidebar.MenuItem>
				<Sidebar.MenuButton
					tooltipContent="顧客管理"
					tooltipContentProps={{ forceMount: true, escapeKeydownBehavior: 'defer-otherwise-close' }}
				>
					顧客
				</Sidebar.MenuButton>
			</Sidebar.MenuItem>
		</Sidebar.Menu>
	</Sidebar.Root>
	<Sidebar.Inset>
		<Sidebar.Trigger />
		<Sample />
	</Sidebar.Inset>
</Sidebar.Provider>
