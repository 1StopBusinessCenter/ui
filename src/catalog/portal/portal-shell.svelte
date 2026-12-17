<script lang="ts">
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
	import * as Breadcrumb from '#lib/components/ui/breadcrumb/index.js';
	import * as Collapsible from '#lib/components/ui/collapsible/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import HouseIcon from '@lucide/svelte/icons/house';
	import GridIcon from '@lucide/svelte/icons/layout-grid';
	import BellIcon from '@lucide/svelte/icons/bell';
	import LinkIcon from '@lucide/svelte/icons/link';
	import GiftIcon from '@lucide/svelte/icons/gift';
	import MailIcon from '@lucide/svelte/icons/mail';
	import FileTextIcon from '@lucide/svelte/icons/file-text';
	import CreditCardIcon from '@lucide/svelte/icons/credit-card';
	import MapPinIcon from '@lucide/svelte/icons/map-pin';
	import PinIcon from '@lucide/svelte/icons/pin';
	import ForwardIcon from '@lucide/svelte/icons/forward';
	import UsersIcon from '@lucide/svelte/icons/users';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
	import ChevronsUpDownIcon from '@lucide/svelte/icons/chevrons-up-down';
	import BookOpenIcon from '@lucide/svelte/icons/book-open';
	import ExternalLinkIcon from '@lucide/svelte/icons/external-link';
	import LanguagesIcon from '@lucide/svelte/icons/languages';
	import type { Component, Snippet } from 'svelte';
	import './portal-c.css';
	import { pinned } from './pinned.js';
	import { go } from './nav.js';

	/**
	 * 会員ポータル共通の枠（左メニュー＋上部バー）。
	 * current: 左メニューで選択中の項目名 / crumbs: パンくず（最後が現在のページ）
	 * tagline: パンくずの位置に出すタグライン（トップページだけで指定する）
	 */
	let {
		current = 'ホーム',
		crumbs = [{ label: 'ホーム' }],
		tagline = '',
		children
	}: {
		current?: string;
		crumbs?: { label: string }[];
		tagline?: string;
		children?: Snippet;
	} = $props();

	type Item = { title: string; icon: Component; children?: string[]; story?: string };
	const portal: Item[] = [
		{ title: 'ホーム', icon: HouseIcon, story: 'portal-home--default' },
		{ title: 'サービス', icon: GridIcon, story: 'portal-services--default' },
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

<Sidebar.Provider
	style="--sidebar-width: 16rem;"
	class="portal-c -m-4 min-h-svh w-[calc(100%+2rem)]! flex-col"
>
	<header class="pc-header sticky top-0 z-30 flex h-16 shrink-0 items-center gap-2 px-4">
		<Sidebar.Trigger class="-ml-1 md:hidden" />
		<div class="flex min-w-0 items-center gap-3">
			<img
				src="/1SBC_Oster_WhiteShirt_Transparent.png"
				alt="1SBC"
				class="size-11 shrink-0 object-contain"
			/>
			<div class="hidden min-w-0 leading-tight sm:grid">
				<span class="pc-header__name truncate text-sm font-bold">ワンストップビジネスセンター</span>
				<span class="pc-header__sub truncate text-xs">ワンストップ社内確認用</span>
			</div>
		</div>
		{#if tagline}
			<p
				class="pc-tagline ml-7 line-clamp-2 min-w-0 text-xs leading-tight font-bold text-white md:ml-9 md:line-clamp-1 md:text-base"
				aria-label={tagline}
			>
				<!-- 1文字ずつ動かすため分割。読み上げは aria-label の全文で行う -->
				{#each [...tagline] as ch, i (i)}<span class="pc-tagline__c" style="--i:{i}" aria-hidden="true"
						>{ch}</span
					>{/each}
			</p>
		{:else if crumbs.length > 1}
			<Breadcrumb.Root class="ml-4">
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
		{/if}
		<div class="ml-auto flex items-center gap-1">
			<Button variant="ghost" size="sm" class="hidden text-[9.5pt] sm:inline-flex"
				><BookOpenIcon />チュートリアル</Button
			>
			<Button variant="ghost" size="sm" class="hidden text-[9.5pt] sm:inline-flex"
				><ExternalLinkIcon />サービスサイト</Button
			>
			<Button variant="ghost" size="icon" aria-label="言語を切り替える">
				<LanguagesIcon />
			</Button>
		</div>
	</header>
	<div class="flex min-w-0 flex-1">
		<Sidebar.Root collapsible="icon" class="top-16 h-[calc(100svh-4rem)]!">
			<Sidebar.Content
				class="[&_[data-sidebar=menu-button]]:font-bold [&_[data-sidebar=menu]]:gap-[12px]"
			>
				<Sidebar.Group class="relative pt-10">
					<Sidebar.Trigger
						class="absolute top-1.5 right-2 z-10 hidden group-data-[collapsible=icon]:top-2 group-data-[collapsible=icon]:right-auto group-data-[collapsible=icon]:left-1/2 group-data-[collapsible=icon]:-translate-x-1/2 md:inline-flex"
					/>
					<Sidebar.GroupContent>
						<Sidebar.Menu>
							{#each portal as item (item.title)}
								<Sidebar.MenuItem>
									<Sidebar.MenuButton isActive={item.title === current}>
										{#snippet child({ props })}
											<a
												{...props}
												href={item.story ? `?path=/story/${item.story}` : '#main'}
												onclick={item.story ? (e) => go(e, item.story!) : undefined}
											>
												<item.icon />
												<span>{item.title}</span>
											</a>
										{/snippet}
									</Sidebar.MenuButton>
								</Sidebar.MenuItem>
							{/each}
						</Sidebar.Menu>
					</Sidebar.GroupContent>
				</Sidebar.Group>
				<Sidebar.Group>
					<Sidebar.GroupLabel class="font-bold text-[#a84708]">マイメニュー</Sidebar.GroupLabel>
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
				<!-- ピン留めしたサービス: 増えても場所を取らないよう、間隔を詰め、色つきの面にまとめる -->
				<Sidebar.Group
					class="mx-2 mt-2 mb-2 w-auto rounded-[10px] bg-[#fff1dc] p-2 group-data-[collapsible=icon]:mx-0 group-data-[collapsible=icon]:bg-transparent"
				>
					<Sidebar.GroupLabel class="justify-between font-bold text-[#a84708]"
						>ピン留めしたサービス<PinIcon class="size-3.5 shrink-0" aria-hidden="true" /></Sidebar.GroupLabel
					>
					<Sidebar.GroupContent>
						<Sidebar.Menu class="max-h-60 gap-0.5! overflow-x-hidden overflow-y-auto">
							{#each pinned as item (item.title)}
								<Sidebar.MenuItem>
									<Sidebar.MenuButton
										class="group/pin h-8 font-medium! hover:bg-white [&>*]:motion-safe:transition-transform [&>*]:motion-safe:group-hover/pin:translate-x-1"
									>
										<item.icon class="transition-colors group-hover/pin:text-[#c0540a]" />
										<span>{item.title}</span>
									</Sidebar.MenuButton>
								</Sidebar.MenuItem>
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
			<main id="main" class="mx-auto flex w-full max-w-[1600px] flex-col gap-6 p-4 md:p-6">
				{@render children?.()}
			</main>
		</Sidebar.Inset>
	</div>
</Sidebar.Provider>
