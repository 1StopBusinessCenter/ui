<script lang="ts">
	import PortalShell from './portal-shell.svelte';
	import ServiceCard from './service-card.svelte';
	import { available, comingSoon, inUse } from './services.js';
</script>

<PortalShell current="サービス" crumbs={[{ label: 'ホーム' }, { label: 'サービス' }]}>
	<!-- 上の帯: 新サービスのお知らせ（現在のポータルでは、4つのバナーが順に切り替わる。ここでは、1つ目の見本） -->
	<section class="pc-banner" aria-label="新サービスのご案内">
		<div class="pc-banner__text">
			<p class="flex flex-wrap items-center gap-2 text-sm font-black">
				<span class="text-[#c0540a]">1SBC</span> 1SBC Bots
				<span class="pc-chip pc-chip--yellow pc-chip--sm">近日公開</span>
			</p>
			<p class="text-3xl leading-snug font-black md:text-4xl">
				あなたの仕事に、<br /><span class="text-[#c0540a]">クラウドのAI秘書</span>を。
			</p>
			<p class="text-sm leading-relaxed text-muted-foreground">
				調べものや資料の要約を、チャットで依頼。
			</p>
			<p class="text-sm font-black tabular-nums">2026年12月24日 公開予定</p>
		</div>
		<div class="pc-banner__media">
			<img src="/robo00.png" alt="1SBC Bots（見本）" class="pc-banner__img" />
		</div>
	</section>

	<h1 class="text-2xl font-black">サービス</h1>

	<!-- 一番上: ご利用中のサービス（契約しているもの） -->
	<section class="flex flex-col gap-4" aria-labelledby="svc-in-use">
		<div>
			<p class="pc-label">IN USE</p>
			<h2 id="svc-in-use" class="text-xl font-black">ご利用中のサービス</h2>
		</div>
		<ul class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
			{#each inUse as s (s.title)}
				<ServiceCard {s} inUse />
			{/each}
		</ul>
	</section>

	<section class="mt-8 flex flex-col gap-4" aria-labelledby="svc-available">
		<div>
			<p class="pc-label">SERVICES</p>
			<h2 id="svc-available" class="text-xl font-black">ご利用いただけるサービス</h2>
		</div>
		<ul class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
			{#each available as s (s.title)}
				<ServiceCard {s} />
			{/each}
		</ul>
	</section>

	<section class="mt-8 flex flex-col gap-4" aria-labelledby="svc-soon">
		<div>
			<p class="pc-label">COMING SOON</p>
			<h2 id="svc-soon" class="text-xl font-black">近日公開のサービス</h2>
		</div>
		<ul class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
			{#each comingSoon as s (s.title)}
				<ServiceCard {s} soon />
			{/each}
		</ul>
	</section>
</PortalShell>
