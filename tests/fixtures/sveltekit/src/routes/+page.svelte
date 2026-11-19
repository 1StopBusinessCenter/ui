<script lang="ts">
	import '../app.css';
	import Sample from '../Sample.svelte';
	import * as NativeSelect from '@1sbc/ui/native-select';
	import * as Tabs from '@1sbc/ui/tabs';
	import * as Sidebar from '@1sbc/ui/sidebar';
	let selectRef = $state<HTMLSelectElement | null>(null);
</script>

<Sidebar.Provider open={false}>
	<Sidebar.Root
		collapsible="icon"
		mobileTitle="業務メニュー"
		mobileDescription="業務画面へ移動します。"
	>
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
		<NativeSelect.Root bind:ref={selectRef} aria-label="表示する顧客">
			<NativeSelect.Option value="all">全件</NativeSelect.Option>
			<NativeSelect.Option value="active">有効</NativeSelect.Option>
		</NativeSelect.Root>
		<Tabs.Root value="customer" data-testid="horizontal-tabs">
			<Tabs.List>
				<Tabs.Trigger value="customer">顧客情報</Tabs.Trigger>
				<Tabs.Trigger value="contract">契約情報</Tabs.Trigger>
			</Tabs.List>
			<Tabs.Content value="customer">顧客詳細</Tabs.Content>
			<Tabs.Content value="contract">契約詳細</Tabs.Content>
		</Tabs.Root>
		<Tabs.Root value="overview" orientation="vertical" data-testid="vertical-tabs">
			<Tabs.List>
				<Tabs.Trigger value="overview">概要</Tabs.Trigger>
			</Tabs.List>
			<Tabs.Content value="overview">概要詳細</Tabs.Content>
		</Tabs.Root>
	</Sidebar.Inset>
</Sidebar.Provider>
