<script lang="ts">
	import * as Carousel from '#lib/components/ui/carousel/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import GridIcon from '@lucide/svelte/icons/layout-grid';
	import LinkIcon from '@lucide/svelte/icons/link';
	import GiftIcon from '@lucide/svelte/icons/gift';
	import MailIcon from '@lucide/svelte/icons/mail';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import PinIcon from '@lucide/svelte/icons/pin';
	import { onMount, type Component } from 'svelte';
	import type { CarouselAPI } from '#lib/components/ui/carousel/context.js';
	import PortalShell from './portal-shell.svelte';
	import RecommendationCard from './recommendation-card.svelte';
	import { recommendations } from './recommendations.js';
	import { pinned } from './pinned.js';
	import ServiceCard from './service-card.svelte';
	import { go } from './nav.js';
	import { available, comingSoon } from './services.js';

	/** バーチャルオフィスの契約者か。契約者だけに「マイメニュー」を出す */
	let { contractor = true }: { contractor?: boolean } = $props();

	/** 最新のお知らせ（1件目だけ実際の文面。2件目以降は切り替えの見本） */
	const notices = [
		{ date: '2026.12.10', title: '会員マイページが会員ポータルとしてリニューアルしました' },
		{ date: '2026.12.01', title: 'お知らせのタイトルが入ります（見本）' },
		{ date: '2026.11.20', title: 'お知らせのタイトルが入ります（見本）その2' }
	];
	let noticeIndex = $state(0);
	let paused = $state(false);
	onMount(() => {
		// 「動きを減らす」設定では、自動で切り替えない
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const t = setInterval(() => {
			if (!paused) noticeIndex = (noticeIndex + 1) % notices.length;
		}, 4000);
		return () => clearInterval(t);
	});

	/** スライドショーの自動送り: 6秒ごとに、右から左へ流れる。ホバー/フォーカス中は止まる */
	let slideApi = $state<CarouselAPI>();
	$effect(() => {
		const api = slideApi;
		if (!api || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		let hold = false;
		const root = api.rootNode();
		const on = () => (hold = true);
		const off = () => (hold = false);
		const events = [
			['mouseenter', on],
			['mouseleave', off],
			['focusin', on],
			['focusout', off]
		] as const;
		for (const [e, f] of events) root.addEventListener(e, f);
		const t = setInterval(() => {
			if (!hold) api.scrollNext();
		}, 6000);
		return () => {
			clearInterval(t);
			for (const [e, f] of events) root.removeEventListener(e, f);
		};
	});

	/** スライドショー（左=文、右=画像。画像は仮置き。Botsだけ公式キャラの画像。Bots＝ワンストップAIボット） */
	const slides = [
		{
			chip: 'pc-chip--yellow',
			label: '追加契約プログラム',
			title: '初期費用0円・月額利用料3か月無料の「追加契約プログラム」',
			date: '2026年8月1日（土）',
			text: '追加でご契約いただく方への、会員向けのキャンペーンです。',
			cta: '詳細を見る',
			card: '#e6f1fb',
			dark: false,
			bg: 'transparent',
			fg: '#000',
			big: '0',
			unit: '円',
			cap: '初期費用',
			image: '/additional-contract-1080x1080.jpg',
			alt: '全国の店舗の外観の3D画像を並べたコラージュ',
			fit: 'cover',
			gift: ''
		},
		{
			chip: 'pc-chip--yellow',
			label: '友人・知人ご紹介キャンペーン',
			title: '友人紹介でAmazonギフトカード30,000円プレゼント！',
			date: '2026年8月1日（土）',
			text: '紹介した方も、された方も、特典あり。',
			cta: '紹介リンクを作る',
			card: '#fffbd1',
			dark: false,
			bg: 'transparent',
			fg: '#000',
			big: '',
			unit: '',
			cap: '',
			image: '/firend_banner-1080x1080.png',
			alt: '友人・知人ご紹介キャンペーン。ご紹介すると、おふたりに特典。ご紹介した方にはAmazonギフトカード30,000円分。ご紹介された方は、初期費用と月額が4か月分無料（通常は3か月分）。',
			fit: 'cover',
			gift: '/gift.png'
		},
		{
			chip: 'pc-chip--on-dark',
			label: 'NEW',
			title: '第1弾は、ワンストップAIボット。あなたの仕事に、AIアシスタントを。',
			// サービス紹介の文字組み。区切りは、狭い幅で折り返してよい位置
			product: {
				lead: '第1弾は、',
				name: ['ワンストップ', 'AIボット'],
				tagline: ['あなたの仕事に、', 'AIアシスタントを。']
			},
			date: '',
			text: 'ワンストップビジネスセンターの会員向けに、業務を手伝うAIボットを順次お届けします。',
			cta: '公開予定のアプリを見る',
			card: '#0c0c0c',
			dark: true,
			bg: 'transparent',
			fg: '#fff',
			big: '',
			unit: '',
			cap: '',
			image: '/robo00.png',
			alt: 'ワンストップAIボット（見本）',
			fit: 'contain',
			gift: ''
		}
	];

	/** 売り場: サービスから探す（業務アイコン=黄色の塗り＋黒の線） */
	const finder: { title: string; icon: Component }[] = [
		{ title: 'サービス', icon: GridIcon },
		{ title: '紹介リンク作成', icon: LinkIcon },
		{ title: '契約者特典一覧', icon: GiftIcon },
		{ title: 'お問い合わせ', icon: MailIcon }
	];
	/** マイメニュー: ご契約の状態（見本の値） */
	const contract = [
		{ label: '契約拠点', value: '渋谷店' },
		{ label: '契約更新日', value: '2027.03.31' },
		{ label: 'ご利用中のサービス', value: '3件' }
	];
</script>

<PortalShell
	current="ホーム"
	crumbs={[{ label: 'ホーム' }]}
	tagline="ビジネスに必要なサービスをワンストップでご提供"
>
	<!-- ================= 売り場（サービス寄り）================= -->
	<section class="flex flex-col gap-5" aria-labelledby="zone-shop">
		<h2 id="zone-shop" class="sr-only">いま使える特典・サービス</h2>

		<!-- 主役: スライドショー（楕円形の大きなボックス。左=タイトルと文、右=画像。両隣が少し見える） -->
		<div class="flex flex-col items-center gap-6">
			<Carousel.Root
				opts={{ align: 'center', loop: true }}
				setApi={(a) => (slideApi = a)}
				class="w-full"
				aria-label="特典・サービスのスライドショー"
			>
				<Carousel.Content class="-ml-4">
					{#each slides as sl (sl.title)}
						<Carousel.Item class="basis-[88%] pl-4 md:basis-[80%]">
							<div
								class="grid h-full gap-6 rounded-[40px] border border-(--pc-line) p-6 md:grid-cols-[1.1fr_1fr] md:items-center md:gap-10 md:rounded-[56px] md:p-10 {sl.dark
									? 'pc-slide--dark'
									: ''}"
								style="background-color:{sl.card}; {sl.dark ? 'color:#fff;' : ''}"
							>
								<div class="flex flex-col items-start gap-4">
									<span class="pc-chip {sl.chip}">{sl.label}</span>
									{#if sl.product}
										<h3 class="flex flex-col font-black">
											<span class="text-sm leading-snug md:text-base">{sl.product.lead}</span>
											<span class="mt-1 text-[24px] leading-tight md:text-[34px]">
												{#each sl.product.name as part (part)}<span class="inline-block">{part}</span
													>{/each}
											</span>
											<span
												class="mt-3 text-base leading-snug text-(--pc-orange) md:text-xl"
											>
												{#each sl.product.tagline as part (part)}<span class="inline-block"
														>{part}</span
													>{/each}
											</span>
										</h3>
									{:else}
										<h3 class="text-[22px] leading-snug font-black md:text-[26px]">{sl.title}</h3>
									{/if}
									{#if sl.date}
										<p class="text-sm leading-relaxed font-bold {sl.dark ? 'text-[#d6d6d6]' : ''}">
										{sl.date}
									</p>
									{/if}
									<p class="text-sm leading-relaxed {sl.dark ? 'text-[#d6d6d6]' : ''}">{sl.text}</p>
									{#if sl.gift}
										<div class="flex items-center gap-3">
											<p class="text-lg leading-snug font-bold">
												Amazonギフトカード<br /><span class="pc-gift-yen">30,000</span>円分
											</p>
										</div>
									{/if}
									<a
										href="#main"
										class="pc-btn {sl.dark ? 'pc-btn--on-dark' : 'pc-btn--outline'}"
										>{sl.cta}<ArrowRightIcon class="size-4" /></a
									>
								</div>
								<div
									class="flex items-center justify-center overflow-hidden rounded-3xl {sl.fit ===
									'cover'
										? ''
										: 'min-h-52 p-4 md:min-h-72'}"
									style="background:{sl.bg}; color:{sl.fg}"
								>
									{#if sl.image && sl.fit === 'cover'}
										<img
											src={sl.image}
											alt={sl.alt}
											class="block aspect-square w-full max-w-72 rounded-3xl object-cover md:max-w-80"
										/>
									{:else if sl.image}
										<img src={sl.image} alt={sl.alt} class="h-52 w-auto object-contain md:h-64" />
									{:else}
										<p class="pc-num" aria-label={sl.big + sl.unit}>
											<span class="pc-num__big">{sl.big}</span><span class="pc-num__unit"
												>{sl.unit}</span
											>
											<span class="pc-num__cap">{sl.cap}</span>
										</p>
									{/if}
								</div>
							</div>
						</Carousel.Item>
					{/each}
				</Carousel.Content>
				<Carousel.Previous
					size="icon"
					class="pc-arrow start-[6%] z-10 -translate-x-1/2 md:start-[10%]"
				/>
				<Carousel.Next size="icon" class="pc-arrow end-[6%] z-10 translate-x-1/2 md:end-[10%]" />
			</Carousel.Root>
		</div>

		<!-- 最新のお知らせ（白枠のカード） -->
		<Card.Root class="rounded-3xl border border-(--pc-line) py-5 ring-0">
			<Card.Content class="flex items-center gap-3">
				<h2 class="sr-only">お知らせ</h2>
				<span class="pc-chip pc-chip--orange pc-chip--lg mr-2 shrink-0">お知らせ</span>
				<!-- 数秒ごとに、1件ずつ縦に切り替わる。ホバー/フォーカス中は止まる -->
				<div
					role="group"
					aria-label="最新のお知らせ"
					class="h-10 min-w-0 flex-1 overflow-hidden"
					onmouseenter={() => (paused = true)}
					onmouseleave={() => (paused = false)}
					onfocusin={() => (paused = true)}
					onfocusout={() => (paused = false)}
				>
					<div
						class="pc-ticker flex flex-col"
						style="transform: translateY(-{noticeIndex * 2.5}rem)"
					>
						{#each notices as n, i (n.title)}
							<a
								href="#main"
								tabindex={i === noticeIndex ? 0 : -1}
								aria-hidden={i === noticeIndex ? undefined : 'true'}
								class="flex h-10 min-w-0 shrink-0 items-center gap-3 rounded-lg px-1 hover:bg-muted"
							>
								<span class="text-sm text-muted-foreground tabular-nums">{n.date}</span>
								<span class="min-w-0 flex-1 truncate text-sm font-medium">{n.title}</span>
							</a>
						{/each}
					</div>
				</div>
				<Button variant="link" size="sm" class="shrink-0">一覧を見る</Button>
			</Card.Content>
		</Card.Root>

		<!-- サービス: 主なサービス3件と近日公開3件。一覧は「サービス」ページへ -->
		<section class="mt-10 flex flex-col gap-6" aria-labelledby="zone-svc">
			<div class="flex flex-wrap items-end justify-between gap-2">
				<div>
					<p class="pc-label">SERVICES</p>
					<h2 id="zone-svc" class="text-2xl font-black">おすすめサービス</h2>
				</div>
				<Button
					variant="link"
					size="sm"
					class="group/all gap-1.5 text-sm font-bold text-black hover:text-black"
					href="?path=/story/portal-services--default"
					onclick={(e: MouseEvent) => go(e, 'portal-services--default')}
					>一覧を見る<ArrowRightIcon
						class="size-4 text-(--pc-orange) motion-safe:transition-transform motion-safe:group-hover/all:translate-x-1"
					/></Button
				>
			</div>
			<div>
				<ul class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
					<!-- 契約済み（ご利用中）は出さず、これから契約してもらえそうなものを出す -->
					{#each available.slice(0, 3) as s (s.title)}
						<ServiceCard {s} />
					{/each}
					{#each comingSoon.slice(0, 3) as s (s.title)}
						<ServiceCard {s} soon />
					{/each}
				</ul>
			</div>
			<div class="flex justify-center">
				<Button
					size="lg"
					class="h-14 min-w-72 rounded-full bg-[#c0540a] px-10 text-base font-black text-white hover:bg-[#8f3f08] focus-visible:ring-[#c0540a]/40 motion-safe:transition-transform motion-safe:hover:-translate-y-0.5"
					href="?path=/story/portal-services--default"
					onclick={(e: MouseEvent) => go(e, 'portal-services--default')}
				>
					サービス一覧を見る<ArrowRightIcon />
				</Button>
			</div>
		</section>

		<!-- おすすめ情報一覧 -->
		<div class="mt-10 flex flex-col gap-4" role="group" aria-labelledby="rec-list">
			<div class="flex flex-wrap items-end justify-between gap-2">
				<div>
					<p class="pc-label">RECOMMEND</p>
					<h2 id="rec-list" class="text-2xl font-black">おすすめ情報一覧</h2>
				</div>
				<Button
					variant="link"
					size="sm"
					class="group/all gap-1.5 text-sm font-bold text-black hover:text-black"
					>一覧を見る<ArrowRightIcon
						class="size-4 text-(--pc-orange) motion-safe:transition-transform motion-safe:group-hover/all:translate-x-1"
					/></Button
				>
			</div>
			<ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{#each recommendations as r (r.title)}
					<li>
						<RecommendationCard
							date={r.date}
							title={r.title}
							description={r.description}
							tone={r.tone}
							image={r.image}
						/>
					</li>
				{/each}
			</ul>
			<!-- サービスの「サービス一覧を見る」と同じ見た目のボタン -->
			<div class="mt-2 flex justify-center">
				<Button
					size="lg"
					class="h-14 min-w-72 rounded-full bg-[#c0540a] px-10 text-base font-black text-white hover:bg-[#8f3f08] focus-visible:ring-[#c0540a]/40 motion-safe:transition-transform motion-safe:hover:-translate-y-0.5"
					href="?path=/story/portal-recommendations--default"
					onclick={(e: MouseEvent) => go(e, 'portal-recommendations--default')}
				>
					おすすめ情報一覧を見る<ArrowRightIcon />
				</Button>
			</div>
		</div>

		{#if contractor}
			<!-- ================= マイページ（コーポレート寄り・静か）================= -->
			<section
				class="mt-10 flex flex-col gap-5 rounded-3xl bg-(--pc-beige-dark) p-5 md:p-8"
				aria-labelledby="zone-my"
			>
				<div>
					<p class="pc-label">MY MENU</p>
					<h2 id="zone-my" class="text-2xl font-black">マイメニュー</h2>
				</div>

				<div class="grid gap-4 lg:grid-cols-2">
					<!-- ① ご契約の状態（値は見本）。②と、上段・区切り線・ボタンの高さをそろえる -->
					<Card.Root class="border border-(--pc-line) ring-0">
						<Card.Header>
							<Card.Title class="pc-card-title">ご契約の状態</Card.Title>
						</Card.Header>
						<Card.Content class="flex flex-1 flex-col gap-4">
							<div class="flex min-h-16 flex-col justify-end gap-1">
								<span class="text-sm text-muted-foreground">ご契約中のプラン</span>
								<span class="text-xl leading-snug font-black">プレミアムプラン</span>
							</div>
							<dl class="grid grid-cols-3 gap-3 border-t border-border pt-4 text-sm">
								{#each contract as c (c.label)}
									<div class="flex flex-col gap-1">
										<dt class="text-xs text-muted-foreground">{c.label}</dt>
										<dd class="font-bold">{c.value}</dd>
									</div>
								{/each}
							</dl>
							<div class="mt-auto pt-3">
								<Button variant="outline" size="sm" class="h-9 px-5 text-[13px]"
									>契約情報を見る<ChevronRightIcon /></Button
								>
							</div>
						</Card.Content>
					</Card.Root>

					<!-- ② 郵便物 -->
					<Card.Root class="border border-(--pc-line) ring-0">
						<Card.Header>
							<Card.Title class="pc-card-title">郵便物</Card.Title>
						</Card.Header>
						<Card.Content class="flex flex-1 flex-col gap-4">
							<div class="flex min-h-16 items-end justify-between gap-3">
								<span class="text-sm text-muted-foreground">指示が必要なもの</span>
								<span class="pc-count pc-count--alert pc-count--lg">4<small>件</small></span>
							</div>
							<div class="flex items-end justify-between gap-3 border-t border-border pt-4">
								<span class="text-sm text-muted-foreground">無料転送</span>
								<span class="pc-count pc-count--lg">0<small>件</small></span>
							</div>
							<div class="mt-auto pt-3">
								<Button variant="outline" size="sm" class="h-9 px-5 text-[13px]"
									>郵便物を確認する<ChevronRightIcon /></Button
								>
							</div>
						</Card.Content>
					</Card.Root>
				</div>

				<!-- ピン留め -->
				<div class="flex flex-col gap-3">
					<div class="flex flex-wrap items-center justify-between gap-2">
						<h3 class="text-base font-black">ピン留めしたサービス</h3>
						<Button variant="outline" size="sm"><PinIcon />ピン留めを編集</Button>
					</div>
					<ul class="flex flex-wrap gap-2">
						{#each pinned as p (p.title)}
							<li>
								<a
									href="#main"
									class="group/pin inline-flex h-14 min-w-56 items-center gap-3 rounded-full border-2 border-black bg-white pr-5 pl-6 text-base font-bold transition-colors hover:border-[#c0540a] hover:bg-[#c0540a] hover:text-white motion-safe:transition-transform motion-safe:hover:-translate-y-0.5"
								>
									<p.icon class="size-5 shrink-0" />
									<span class="min-w-0 flex-1">{p.title}</span>
									<ArrowRightIcon
										class="size-5 shrink-0 motion-safe:transition-transform motion-safe:group-hover/pin:translate-x-1"
									/>
								</a>
							</li>
						{/each}
					</ul>
				</div>
			</section>
		{/if}
	</section>

	<!-- サービスから探す（4列の格子）。いったん、一番下に置く -->
	<ul aria-label="サービスから探す" class="grid grid-cols-2 gap-3 md:grid-cols-4">
		{#each finder as f (f.title)}
			<li>
				<a
					href="#main"
					class="group/f flex h-full flex-col items-center gap-2 rounded-3xl border border-(--pc-line) bg-white px-4 py-3 text-center transition-colors hover:bg-(--pc-beige-dark)"
				>
					<span
						class="flex size-10 items-center justify-center rounded-full bg-(--pc-beige-dark) text-black group-hover/f:bg-white"
					>
						<f.icon class="size-5" strokeWidth={1.5} />
					</span>
					<span class="text-sm font-bold">{f.title}</span>
				</a>
			</li>
		{/each}
	</ul>
</PortalShell>
