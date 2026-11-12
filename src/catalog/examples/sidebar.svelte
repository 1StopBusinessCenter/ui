<script lang="ts">
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
</script>

<Sidebar.Provider class="min-h-80" style="--sidebar-width: 14rem;">
	<Sidebar.Root collapsible="none" class="min-h-80">
		<Sidebar.Header><strong>1SBC ERP</strong></Sidebar.Header>
		<Sidebar.Content
			><Sidebar.Group
				><Sidebar.GroupLabel>業務</Sidebar.GroupLabel><Sidebar.GroupContent
					><Sidebar.Menu>
						{#each ['ダッシュボード', '顧客管理', '請求書'] as label (label)}
							<Sidebar.MenuItem
								><Sidebar.MenuButton isActive={label === '顧客管理'}>{label}</Sidebar.MenuButton
								></Sidebar.MenuItem
							>
						{/each}
					</Sidebar.Menu></Sidebar.GroupContent
				></Sidebar.Group
			></Sidebar.Content
		>
		<Sidebar.Footer>見本のワークスペース</Sidebar.Footer>
	</Sidebar.Root>
	<Sidebar.Inset class="p-4"><p>アプリケーションの内容</p></Sidebar.Inset>
</Sidebar.Provider>
