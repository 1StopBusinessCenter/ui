<script lang="ts">
	import * as Carousel from '#lib/components/ui/carousel/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import GridIcon from '@lucide/svelte/icons/layout-grid';
	import LinkIcon from '@lucide/svelte/icons/link';
	import GiftIcon from '@lucide/svelte/icons/gift';
	import MailIcon from '@lucide/svelte/icons/mail';
	import FileTextIcon from '@lucide/svelte/icons/file-text';
	import CreditCardIcon from '@lucide/svelte/icons/credit-card';
	import MapPinIcon from '@lucide/svelte/icons/map-pin';
	import UsersIcon from '@lucide/svelte/icons/users';
	import CalendarIcon from '@lucide/svelte/icons/calendar-days';
	import StoreIcon from '@lucide/svelte/icons/store';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import PencilIcon from '@lucide/svelte/icons/pencil';
	import { onMount, type Component } from 'svelte';
	import PortalShell from './portal-shell.svelte';
	import RecommendationCard from './recommendation-card.svelte';
	import { recommendations } from './recommendations.js';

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

	/** スライドショー（左=文、右=画像。画像は仮置き。Botsだけ公式キャラの画像） */
	const slides = [
		{
			chip: 'pc-chip--yellow',
			label: '追加契約プログラム',
			title: '初期費用0円・月額利用料3か月無料の「追加契約プログラム」',
			date: '2026年8月1日（土）',
			text: '追加でご契約いただく方への、会員向けのキャンペーンです。',
			cta: '詳細を見る',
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
			label: '友人紹介',
			title: '友人紹介でAmazonギフトカード30,000円プレゼント！',
			date: '2026年8月1日（土）',
			text: '紹介した方も、された方も、特典あり。',
			cta: '紹介リンクを作る',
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
			chip: 'pc-chip--yellow',
			label: 'NEW',
			title: '第1弾は、1SBC Bots。あなたの仕事に、AIアシスタントを。',
			date: '12月24日 公開予定',
			text: 'ワンストップビジネスセンターの会員向けに、業務を手伝うAIボットを順次お届けします。',
			cta: '公開予定のアプリを見る',
			bg: '#f1eee7',
			fg: '#000',
			big: '',
			unit: '',
			cap: '',
			image: '/robo00.png',
			alt: '1SBC Bots（見本）',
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
	/** マイページ */
	const myMenu: { title: string; icon: Component }[] = [
		{ title: '契約情報', icon: FileTextIcon },
		{ title: '請求・お支払い', icon: CreditCardIcon },
		{ title: '住所・転送先', icon: MapPinIcon },
		{ title: 'メンバー', icon: UsersIcon }
	];
	const pinned: { title: string; icon: Component }[] = [
		{ title: '郵便物', icon: MailIcon },
		{ title: '会議室', icon: CalendarIcon },
		{ title: 'ワンストップモール', icon: StoreIcon }
	];
</script>

<PortalShell current="ホーム" crumbs={[{ label: 'ホーム' }]}>
	<!-- ================= 売り場（サービス寄り）================= -->
	<section class="flex flex-col gap-5" aria-labelledby="zone-shop">
		<h2 id="zone-shop" class="sr-only">いま使える特典・サービス</h2>

		<!-- 主役: スライドショー（楕円形の大きなボックス。左=タイトルと文、右=画像。両隣が少し見える） -->
		<div class="flex flex-col items-center gap-6">
			<Carousel.Root
				opts={{ align: 'center', loop: true }}
				class="w-full"
				aria-label="特典・サービスのスライドショー"
			>
				<Carousel.Content class="-ml-4">
					{#each slides as sl (sl.title)}
						<Carousel.Item class="basis-[88%] pl-4 md:basis-[80%]">
							<div
								class="grid h-full gap-6 rounded-[40px] border border-(--pc-line) bg-white p-6 md:grid-cols-[1.1fr_1fr] md:items-center md:gap-10 md:rounded-[56px] md:p-10"
							>
								<div class="flex flex-col items-start gap-4">
									<span class="pc-chip {sl.chip}">{sl.label}</span>
									<h3 class="text-xl leading-snug font-black md:text-2xl">{sl.title}</h3>
									<p class="text-sm leading-relaxed font-bold">{sl.date}</p>
									<p class="text-sm leading-relaxed">{sl.text}</p>
									{#if sl.gift}
										<div class="flex items-center gap-3">
											<p class="text-lg leading-snug font-bold">
												Amazonギフトカード<br /><span class="pc-gift-yen">30,000</span>円分
											</p>
										</div>
									{/if}
									<a href="#main" class="pc-btn pc-btn--outline"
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
								<span class="pc-chip pc-chip--orange pc-chip--lg mr-2 shrink-0">お知らせ</span>
								<span class="text-sm text-muted-foreground tabular-nums">{n.date}</span>
								<span class="min-w-0 flex-1 truncate text-sm font-medium">{n.title}</span>
							</a>
						{/each}
					</div>
				</div>
				<Button variant="link" size="sm" class="shrink-0">一覧を見る</Button>
			</Card.Content>
		</Card.Root>

		<!-- サービスから探す（4列の格子） -->
		<ul class="grid grid-cols-2 gap-3 md:grid-cols-4">
			{#each finder as f (f.title)}
				<li>
					<a
						href="#main"
						class="group/f flex h-full flex-col items-center gap-3 rounded-3xl border border-(--pc-line) bg-white p-5 text-center transition-colors hover:bg-(--pc-beige-dark)"
					>
						<span
							class="flex size-14 items-center justify-center rounded-full bg-(--pc-yellow) text-black"
						>
							<f.icon class="size-7" strokeWidth={2.5} />
						</span>
						<span class="text-sm font-bold">{f.title}</span>
					</a>
				</li>
			{/each}
		</ul>

		<!-- おすすめ情報一覧 -->
		<div class="flex flex-col gap-4" role="group" aria-labelledby="rec-list">
			<div class="flex flex-wrap items-center justify-between gap-2">
				<h3 id="rec-list" class="text-lg font-black">おすすめ情報一覧</h3>
				<Button variant="link" size="sm">すべて見る</Button>
			</div>
			<ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{#each recommendations as r (r.title)}
					<li>
						<RecommendationCard
							date={r.date}
							title={r.title}
							tone={r.tone}
							image={r.image}
							badge={false}
						/>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<!-- ================= マイページ（コーポレート寄り・静か）================= -->
	<section
		class="flex flex-col gap-5 rounded-3xl bg-(--pc-beige-dark) p-5 md:p-8"
		aria-labelledby="zone-my"
	>
		<div>
			<p class="pc-label">MY PAGE</p>
			<h2 id="zone-my" class="text-2xl font-black">マイページ</h2>
			<p class="mt-1 text-sm text-muted-foreground">ご契約の状況を、まとめて確認できます。</p>
		</div>

		<div class="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
			<div class="flex flex-col gap-4">
				<Card.Root>
					<Card.Header>
						<Card.Title class="text-base">郵便物</Card.Title>
					</Card.Header>
					<Card.Content class="flex flex-col gap-4">
						<div class="grid grid-cols-2 gap-4">
							<div class="flex flex-col gap-1">
								<span class="text-sm text-muted-foreground">指示が必要なもの</span>
								<span class="pc-count pc-count--alert">4<small>件</small></span>
							</div>
							<div class="flex flex-col gap-1">
								<span class="text-sm text-muted-foreground">無料転送</span>
								<span class="pc-count">0<small>件</small></span>
							</div>
						</div>
						<div><Button variant="outline" size="sm">郵便物を確認する</Button></div>
					</Card.Content>
				</Card.Root>
			</div>

			<Card.Root>
				<Card.Header>
					<Card.Title class="text-base">マイメニュー</Card.Title>
				</Card.Header>
				<Card.Content>
					<ul class="flex flex-col">
						{#each myMenu as m (m.title)}
							<li class="border-t border-border first:border-t-0">
								<a
									href="#main"
									class="flex items-center gap-3 py-3.5 text-sm font-bold hover:text-black/70"
								>
									<m.icon class="size-5 shrink-0" />
									<span class="min-w-0 flex-1">{m.title}</span>
									<ChevronRightIcon class="size-4 shrink-0 text-muted-foreground" />
								</a>
							</li>
						{/each}
					</ul>
				</Card.Content>
			</Card.Root>
		</div>

		<!-- ピン留め -->
		<div class="flex flex-col gap-3">
			<div class="flex flex-wrap items-center justify-between gap-2">
				<h3 class="text-base font-black">ピン留めしたサービス</h3>
				<Button variant="outline" size="sm"><PencilIcon />ピン留めを編集</Button>
			</div>
			<ul class="flex flex-wrap gap-2">
				{#each pinned as p (p.title)}
					<li>
						<a
							href="#main"
							class="inline-flex items-center gap-2 rounded-full border border-black bg-white px-4 py-2 text-sm font-bold hover:bg-black hover:text-white"
						>
							<p.icon class="size-4" />{p.title}
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</section>
</PortalShell>
