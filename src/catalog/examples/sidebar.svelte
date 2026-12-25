<script lang="ts">
	import Building2Icon from '@lucide/svelte/icons/building-2';
	import CheckIcon from '@lucide/svelte/icons/check';
	import LogOutIcon from '@lucide/svelte/icons/log-out';
	import SettingsIcon from '@lucide/svelte/icons/settings';
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';

	const orgs = ['サンプル合同会社', '青山デザイン株式会社'];
	let selectedOrg = $state(orgs[0]);
</script>

<Sidebar.Provider class="min-h-80" style="--sidebar-width: 15rem;">
	<Sidebar.AppShell
		collapsible="none"
		class="min-h-80"
		brandName="1Stop Business Center"
		subtitle={selectedOrg}
		user={{ name: '山田 太郎', email: 'taro.yamada@example.com' }}
	>
		{#snippet headerMenu()}
			<DropdownMenu.Group>
				<DropdownMenu.Label>組織を切り替え</DropdownMenu.Label>
				<DropdownMenu.Separator />
				{#each orgs as org (org)}
					<DropdownMenu.Item onSelect={() => (selectedOrg = org)}>
						<Building2Icon />
						<span class="min-w-0 flex-1 truncate">{org}</span>
						{#if org === selectedOrg}<CheckIcon />{/if}
					</DropdownMenu.Item>
				{/each}
			</DropdownMenu.Group>
		{/snippet}

		<Sidebar.Group>
			<Sidebar.GroupLabel>業務</Sidebar.GroupLabel>
			<Sidebar.GroupContent>
				<Sidebar.Menu>
					{#each ['ダッシュボード', '顧客管理', '請求書'] as label (label)}
						<Sidebar.MenuItem>
							<Sidebar.MenuButton isActive={label === '顧客管理'}>{label}</Sidebar.MenuButton>
						</Sidebar.MenuItem>
					{/each}
				</Sidebar.Menu>
			</Sidebar.GroupContent>
		</Sidebar.Group>

		{#snippet accountMenu()}
			<DropdownMenu.Group>
				<DropdownMenu.Item><SettingsIcon />アカウント設定</DropdownMenu.Item>
			</DropdownMenu.Group>
			<DropdownMenu.Separator />
			<DropdownMenu.Group>
				<DropdownMenu.Item variant="destructive"><LogOutIcon />ログアウト</DropdownMenu.Item>
			</DropdownMenu.Group>
		{/snippet}
	</Sidebar.AppShell>
	<Sidebar.Inset class="p-4"><p>アプリケーションの内容</p></Sidebar.Inset>
</Sidebar.Provider>
