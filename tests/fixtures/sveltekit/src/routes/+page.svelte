<script lang="ts">
	import '../app.css';
	import Sample from '../Sample.svelte';
	import * as Sidebar from '@1sbc/ui/sidebar';
</script>

<Sidebar.Provider open={false}>
	<Sidebar.Root collapsible="icon" mobileTitle="業務メニュー" mobileDescription="業務を選択">
		<Sidebar.Menu>
			<Sidebar.MenuItem>
				<Sidebar.MenuButton tooltipContent="顧客管理" tooltipContentProps={{ forceMount: true }}>
					顧客
				</Sidebar.MenuButton>
			</Sidebar.MenuItem>
		</Sidebar.Menu>
	</Sidebar.Root>
	<Sidebar.Inset>
		<Sidebar.Trigger label="業務メニューを開閉" />
		<Sample />
	</Sidebar.Inset>
</Sidebar.Provider>
