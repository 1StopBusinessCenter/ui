<script lang="ts">
	import * as Card from '#lib/components/ui/card/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import ExternalLinkIcon from '@lucide/svelte/icons/external-link';

	/**
	 * おすすめ情報のカード（画像・種別・開催日・タイトル）。
	 * 画像は、デザイン確認用の色面。実装では、サムネイル画像に差し替わります。
	 */
	let {
		kind = 'キャンペーン',
		date,
		title,
		tone,
		image = '',
		badge = true
	}: {
		kind?: string;
		date: string;
		title: string;
		tone: string;
		image?: string;
		badge?: boolean;
	} = $props();
</script>

<a
	href="#main"
	class="group/rec block rounded-4xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
>
	<Card.Root class="h-full gap-0 py-0 transition-shadow group-hover/rec:shadow-lg">
		<!-- マウスを乗せると、画像がゆっくり拡大する（枠からは、はみ出さない）。動きを減らす設定では、拡大しない -->
		<div class="overflow-hidden">
			{#if image}
				<img
					src={image}
					alt=""
					class="aspect-[3/2] w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover/rec:scale-110 motion-safe:group-focus-visible/rec:scale-110"
				/>
			{:else}
				<div
					class="aspect-[3/2] w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover/rec:scale-110"
					style={`background:${tone}`}
					role="img"
					aria-label="サムネイル（見本）"
				></div>
			{/if}
		</div>
		<div class="flex flex-col gap-2 p-4">
			{#if badge}
				<div class="flex items-center gap-2">
					<Badge variant="secondary">{kind}</Badge>
					<span class="text-xs text-muted-foreground tabular-nums">{date}</span>
				</div>
			{:else}
				<span class="text-xs font-bold text-[#c0540a] tabular-nums">{kind}・開催日 {date}</span>
			{/if}
			<div class="flex items-start gap-2">
				<p class="min-w-0 flex-1 text-sm leading-relaxed font-medium">{title}</p>
				<ExternalLinkIcon class="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
				<span class="sr-only">（別タブで開く）</span>
			</div>
		</div>
	</Card.Root>
</a>
