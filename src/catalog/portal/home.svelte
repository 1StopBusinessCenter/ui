<script lang="ts">
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Carousel from '#lib/components/ui/carousel/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { cn } from '#lib/utils.js';
	import type { CarouselAPI } from '#lib/components/ui/carousel/context.js';
	import GridIcon from '@lucide/svelte/icons/layout-grid';
	import BellIcon from '@lucide/svelte/icons/bell';
	import LinkIcon from '@lucide/svelte/icons/link';
	import GiftIcon from '@lucide/svelte/icons/gift';
	import MailIcon from '@lucide/svelte/icons/mail';
	import FileTextIcon from '@lucide/svelte/icons/file-text';
	import CreditCardIcon from '@lucide/svelte/icons/credit-card';
	import MapPinIcon from '@lucide/svelte/icons/map-pin';
	import UsersIcon from '@lucide/svelte/icons/users';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import PencilIcon from '@lucide/svelte/icons/pencil';
	import SparklesIcon from '@lucide/svelte/icons/sparkles';
	import PortalShell from './portal-shell.svelte';
	import RecommendationCard from './recommendation-card.svelte';
	import { recommendations } from './recommendations.js';

	const shortcuts = [
		{
			group: 'ポータル',
			items: [
				{ title: 'サービス', icon: GridIcon },
				{ title: 'お知らせ', icon: BellIcon },
				{ title: '紹介リンク作成', icon: LinkIcon },
				{ title: '契約者特典一覧', icon: GiftIcon },
				{ title: 'お問い合わせ', icon: MailIcon }
			]
		},
		{
			group: 'マイメニュー',
			items: [
				{ title: '契約情報', icon: FileTextIcon },
				{ title: '請求・お支払い', icon: CreditCardIcon },
				{ title: '住所・転送先', icon: MapPinIcon },
				{ title: 'メンバー', icon: UsersIcon }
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

<PortalShell current="ホーム" crumbs={[{ label: 'ホーム' }]}>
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
				<span class="text-sm text-muted-foreground tabular-nums">2026.12.10</span>
				<Badge variant="secondary">お知らせ</Badge>
				<span class="min-w-0 flex-1 basis-60 text-sm font-medium">
					会員マイページが会員ポータルとしてリニューアルしました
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

	<Card.Root>
		<Card.Header>
			<Card.Title class="text-base">郵便物</Card.Title>
		</Card.Header>
		<Card.Content class="flex flex-col gap-4">
			<div class="grid grid-cols-2 gap-4">
				<div class="flex flex-col gap-1.5">
					<span class="text-sm text-muted-foreground">指示が必要なもの</span>
					<span><Badge variant="destructive">4件</Badge></span>
				</div>
				<div class="flex flex-col gap-1.5">
					<span class="text-sm text-muted-foreground">無料転送</span>
					<span class="text-sm font-medium">0件</span>
				</div>
			</div>
			<div><Button variant="outline" size="sm">郵便物を確認する</Button></div>
		</Card.Content>
	</Card.Root>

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

	<Card.Root>
		<Card.Header>
			<Card.Title class="text-base">契約者向けのおすすめ</Card.Title>
		</Card.Header>
		<Card.Content>
			<span class="inline-flex rounded-full bg-muted px-3 py-1.5 text-sm text-muted-foreground">
				対象の契約を選択してください。
			</span>
		</Card.Content>
	</Card.Root>

	<section class="flex flex-col gap-4" aria-labelledby="rec-list">
		<div class="flex flex-wrap items-center justify-between gap-2">
			<h2 id="rec-list" class="text-base font-semibold">おすすめ情報一覧</h2>
			<Button variant="link" size="sm">すべて見る</Button>
		</div>
		<ul class="grid gap-4 sm:grid-cols-2">
			{#each recommendations as r (r.title)}
				<li>
					<RecommendationCard date={r.date} title={r.title} tone={r.tone} badge={false} />
				</li>
			{/each}
		</ul>
	</section>
</PortalShell>
