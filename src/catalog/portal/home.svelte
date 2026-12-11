<script lang="ts">
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
	import * as Breadcrumb from '#lib/components/ui/breadcrumb/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Carousel from '#lib/components/ui/carousel/index.js';
	import * as Collapsible from '#lib/components/ui/collapsible/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import { cn } from '#lib/utils.js';
	import type { CarouselAPI } from '#lib/components/ui/carousel/context.js';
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
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import LanguagesIcon from '@lucide/svelte/icons/languages';
	import BuildingIcon from '@lucide/svelte/icons/building-2';
	import PencilIcon from '@lucide/svelte/icons/pencil';
	import SparklesIcon from '@lucide/svelte/icons/sparkles';
	import type { Component } from 'svelte';

	type Item = { title: string; icon: Component; children?: string[]; current?: boolean };
	const portal: Item[] = [
		{ title: 'ホーム', icon: HouseIcon, current: true },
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
	const shortcuts = [
		{
			group: 'ポータル',
			items: portal.slice(1).map((i) => ({ title: i.title, icon: i.icon }))
		},
		{
			group: 'マイメニュー',
			items: [
				{ title: '契約情報', icon: FileTextIcon },
				{ title: '請求・お支払い', icon: CreditCardIcon },
				{ title: '住所・転送先', icon: MapPinIcon }
			]
		}
	];

	let api = $state<CarouselAPI>();
	let selected = $state(0);
	const slides = [0, 1];
	$effect(() => {
		if (!api) return;
		const update = () => (selected = api!.selectedScrollSnap());
		update();
		api.on('select', update);
		return () => api?.off('select', update);
	});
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
								<Sidebar.MenuButton isActive={item.current}>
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

	<Sidebar.Inset>
		<header
			class="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b bg-background/95 px-4 backdrop-blur"
		>
			<Sidebar.Trigger class="-ml-1" />
			<Separator orientation="vertical" class="mr-2 data-[orientation=vertical]:h-4" />
			<Breadcrumb.Root>
				<Breadcrumb.List>
					<Breadcrumb.Item><Breadcrumb.Page>ホーム</Breadcrumb.Page></Breadcrumb.Item>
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
			<Card.Root>
				<Card.Header>
					<Card.Title class="text-base">お知らせ</Card.Title>
					<Card.Action>
						<Button variant="link" size="sm">一覧を見る</Button>
					</Card.Action>
				</Card.Header>
				<Card.Content>
					<a
						href="#main"
						class="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg p-1 hover:bg-muted"
					>
						<span class="text-sm text-muted-foreground tabular-nums">2026.12.01</span>
						<Badge variant="secondary">お知らせ</Badge>
						<span class="min-w-0 flex-1 basis-60 text-sm font-medium">
							会員ポータルをリニューアルします。新しいポータルでは、契約情報・請求・お支払いをひとつの画面からご確認いただけます。
						</span>
					</a>
				</Card.Content>
			</Card.Root>

			<Carousel.Root setApi={(a) => (api = a)} aria-label="プロモーション">
				<Carousel.Content>
					{#each slides as n (n)}
						<Carousel.Item>
							<div class="grid overflow-hidden rounded-xl border bg-card md:grid-cols-[1.4fr_1fr]">
								<div class="flex flex-col justify-center gap-3 bg-accent p-6 md:p-10">
									<Badge class="w-fit">NEW</Badge>
									<p class="text-xl leading-snug font-bold text-accent-foreground md:text-3xl">
										第1弾は、1SBC Bots。<br />あなたの仕事に、AIアシスタントを。
									</p>
									<p class="text-sm text-accent-foreground/80">
										ワンストップビジネスセンターの会員向けに、業務を手伝うAIボットを順次お届けします。
									</p>
								</div>
								<div
									class="flex flex-col items-start justify-center gap-4 bg-neutral-900 p-6 text-white md:p-10"
								>
									<SparklesIcon class="size-6 text-primary" />
									<div>
										<p class="text-sm opacity-80">AIボット</p>
										<p class="text-2xl font-bold">12.24 公開予定</p>
									</div>
									<Button variant="secondary">公開予定のアプリを見る</Button>
								</div>
							</div>
						</Carousel.Item>
					{/each}
				</Carousel.Content>
			</Carousel.Root>
			<div class="-mt-3 flex justify-center gap-2" role="group" aria-label="ページ送り">
				{#each slides as n (n)}
					<button
						type="button"
						aria-label={`${n + 1}枚目を表示`}
						aria-current={selected === n}
						class={cn(
							'size-2 rounded-full bg-muted-foreground/40 transition-colors',
							selected === n && 'bg-primary'
						)}
						onclick={() => api?.scrollTo(n)}
					></button>
				{/each}
			</div>

			<div class="flex flex-wrap items-center justify-between gap-2">
				<h2 class="text-lg font-semibold">ピン留めしたサービス</h2>
				<Button variant="outline" size="sm"><PencilIcon />ピン留めを編集</Button>
			</div>

			{#each shortcuts as section (section.group)}
				<section class="flex flex-col gap-3">
					<h3 class="text-sm font-medium text-muted-foreground">{section.group}</h3>
					<div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
						{#each section.items as item (item.title)}
							<Card.Root size="sm" class="transition-colors hover:bg-muted/50">
								<Card.Content class="flex items-center gap-3">
									<div
										class="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground"
									>
										<item.icon class="size-4" />
									</div>
									<span class="min-w-0 flex-1 text-sm font-medium">{item.title}</span>
									<Button
										variant="outline"
										size="icon"
										class="rounded-full"
										aria-label={`${item.title}を開く`}
									>
										<ArrowRightIcon />
									</Button>
								</Card.Content>
							</Card.Root>
						{/each}
					</div>
				</section>
			{/each}
		</main>
	</Sidebar.Inset>
</Sidebar.Provider>
