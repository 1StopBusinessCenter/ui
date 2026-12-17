<script lang="ts">
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
	import * as Breadcrumb from '#lib/components/ui/breadcrumb/index.js';
	import * as Collapsible from '#lib/components/ui/collapsible/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import HouseIcon from '@lucide/svelte/icons/house';
	import GridIcon from '@lucide/svelte/icons/layout-grid';
	import BellIcon from '@lucide/svelte/icons/bell';
	import LinkIcon from '@lucide/svelte/icons/link';
	import GiftIcon from '@lucide/svelte/icons/gift';
	import MailIcon from '@lucide/svelte/icons/mail';
	import FileTextIcon from '@lucide/svelte/icons/file-text';
	import CreditCardIcon from '@lucide/svelte/icons/credit-card';
	import MapPinIcon from '@lucide/svelte/icons/map-pin';
	import ForwardIcon from '@lucide/svelte/icons/forward';
	import UsersIcon from '@lucide/svelte/icons/users';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
	import ChevronsUpDownIcon from '@lucide/svelte/icons/chevrons-up-down';
	import LanguagesIcon from '@lucide/svelte/icons/languages';
	import BuildingIcon from '@lucide/svelte/icons/building-2';
	import type { Component, Snippet } from 'svelte';

	/**
	 * 会員ポータル共通の枠（左メニュー＋上部バー）。
	 * current: 左メニューで選択中の項目名 / crumbs: パンくず（最後が現在のページ）
	 */
	let {
		current = 'ホーム',
		crumbs = [{ label: 'ホーム' }],
		children
	}: { current?: string; crumbs?: { label: string }[]; children?: Snippet } = $props();

	type Item = { title: string; icon: Component; children?: string[] };
	const portal: Item[] = [
		{ title: 'ホーム', icon: HouseIcon },
		{ title: 'サービス', icon: GridIcon },
		{ title: 'お知らせ', icon: BellIcon },
		{ title: '紹介リンク作成', icon: LinkIcon },
		{ title: '契約者特典一覧', icon: GiftIcon },
		{ title: 'お問い合わせ', icon: MailIcon }
	];
	const myMenu: Item[] = [
		{ title: '契約情報', icon: FileTextIcon, children: ['契約内容', '契約書類'] },
		{ title: '請求・お支払い', icon: CreditCardIcon, children: ['請求書', 'お支払い方法'] },
		{ title: '住所', icon: MapPinIcon },
		{ title: '転送先', icon: ForwardIcon },
		{ title: 'メンバー', icon: UsersIcon }
	];
</script>

<Sidebar.Provider style="--sidebar-width: 16rem;" class="min-h-svh">
	<Sidebar.Root>
		<Sidebar.Header>
			<Sidebar.Menu>
				<Sidebar.MenuItem>
					<Sidebar.MenuButton size="lg">
						<div
							class="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground"
						>
							<BuildingIcon class="size-4" />
						</div>
						<div class="grid min-w-0 flex-1 text-left text-sm leading-tight">
							<span class="font-medium">ワンストップビジネスセンター</span>
							<span class="truncate text-xs text-muted-foreground">ワンストップ社内確認用</span>
						</div>
						<ChevronsUpDownIcon class="ml-auto size-4" />
					</Sidebar.MenuButton>
				</Sidebar.MenuItem>
			</Sidebar.Menu>
		</Sidebar.Header>
		<Sidebar.Content>
			<Sidebar.Group>
				<Sidebar.GroupLabel>ポータル</Sidebar.GroupLabel>
				<Sidebar.GroupContent>
					<Sidebar.Menu>
						{#each portal as item (item.title)}
							<Sidebar.MenuItem>
								<Sidebar.MenuButton isActive={item.title === current}>
									<item.icon />
									<span>{item.title}</span>
								</Sidebar.MenuButton>
							</Sidebar.MenuItem>
						{/each}
					</Sidebar.Menu>
				</Sidebar.GroupContent>
			</Sidebar.Group>
			<Sidebar.Group>
				<Sidebar.GroupLabel>マイメニュー</Sidebar.GroupLabel>
				<Sidebar.GroupContent>
					<Sidebar.Menu>
						{#each myMenu as item (item.title)}
							{#if item.children}
								<Collapsible.Root class="group/collapsible">
									{#snippet child({ props })}
										<Sidebar.MenuItem {...props}>
											<Collapsible.Trigger>
												{#snippet child({ props })}
													<Sidebar.MenuButton {...props}>
														<item.icon />
														<span>{item.title}</span>
														<ChevronRightIcon
															class="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90"
														/>
													</Sidebar.MenuButton>
												{/snippet}
											</Collapsible.Trigger>
											<Collapsible.Content>
												<Sidebar.MenuSub>
													{#each item.children as sub (sub)}
														<Sidebar.MenuSubItem>
															<Sidebar.MenuSubButton href="#main">
																<span>{sub}</span>
															</Sidebar.MenuSubButton>
														</Sidebar.MenuSubItem>
													{/each}
												</Sidebar.MenuSub>
											</Collapsible.Content>
										</Sidebar.MenuItem>
									{/snippet}
								</Collapsible.Root>
							{:else}
								<Sidebar.MenuItem>
									<Sidebar.MenuButton>
										<item.icon />
										<span>{item.title}</span>
									</Sidebar.MenuButton>
								</Sidebar.MenuItem>
							{/if}
						{/each}
					</Sidebar.Menu>
				</Sidebar.GroupContent>
			</Sidebar.Group>
		</Sidebar.Content>
		<Sidebar.Footer>
			<Sidebar.Menu>
				<Sidebar.MenuItem>
					<Sidebar.MenuButton size="lg">
						<div
							class="flex size-8 shrink-0 items-center justify-center rounded-full bg-sidebar-accent text-sm font-medium text-sidebar-accent-foreground"
						>
							八
						</div>
						<div class="grid min-w-0 flex-1 text-left text-sm leading-tight">
							<span class="truncate font-medium">八代 有史</span>
							<span class="truncate text-xs text-muted-foreground">yashiro@example.com</span>
						</div>
						<ChevronsUpDownIcon class="ml-auto size-4" />
					</Sidebar.MenuButton>
				</Sidebar.MenuItem>
			</Sidebar.Menu>
		</Sidebar.Footer>
		<Sidebar.Rail />
	</Sidebar.Root>

	<Sidebar.Inset class="min-w-0">
		<header
			class="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b bg-background/95 px-4 backdrop-blur"
		>
			<Sidebar.Trigger class="-ml-1" />
			<Separator orientation="vertical" class="mr-2 data-[orientation=vertical]:h-4" />
			<Breadcrumb.Root>
				<Breadcrumb.List>
					{#each crumbs as crumb, i (crumb.label)}
						<Breadcrumb.Item>
							{#if i === crumbs.length - 1}
								<Breadcrumb.Page>{crumb.label}</Breadcrumb.Page>
							{:else}
								<Breadcrumb.Link href="#main">{crumb.label}</Breadcrumb.Link>
							{/if}
						</Breadcrumb.Item>
						{#if i < crumbs.length - 1}<Breadcrumb.Separator />{/if}
					{/each}
				</Breadcrumb.List>
			</Breadcrumb.Root>
			<div class="ml-auto flex items-center gap-1">
				<Button variant="ghost" size="sm" class="hidden sm:inline-flex">チュートリアル</Button>
				<Button variant="ghost" size="sm" class="hidden sm:inline-flex">サービスサイト</Button>
				<Button variant="ghost" size="icon" aria-label="言語を切り替える">
					<LanguagesIcon />
				</Button>
			</div>
		</header>

		<main id="main" class="mx-auto flex w-full max-w-5xl flex-col gap-6 p-4 md:p-6">
			{@render children?.()}
		</main>
	</Sidebar.Inset>
</Sidebar.Provider>
