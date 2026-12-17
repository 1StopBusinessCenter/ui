<script lang="ts">
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import type { Service } from './services.js';

	/** soon: 近日公開 / inUse: ご利用中。アイコンの背景色をセクションごとに分ける */
	let { s, soon = false, inUse = false }: { s: Service; soon?: boolean; inUse?: boolean } =
		$props();
</script>

<li>
	<a
		href="#main"
		class="group/svc flex h-full items-start gap-4 rounded-3xl border border-(--pc-line) bg-white p-5 transition-colors hover:border-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-safe:transition-transform motion-safe:hover:-translate-y-0.5"
	>
		<span
			class="flex size-14 shrink-0 items-center justify-center rounded-full text-black {soon
				? 'bg-(--pc-beige-dark)'
				: inUse
					? 'bg-[#e1f3e4]'
					: 'bg-[#fffbd1]'}"
		>
			<s.icon class="size-7" strokeWidth={1.5} />
		</span>
		<div class="flex min-w-0 flex-1 flex-col gap-1.5">
			<h3 class="text-lg font-black">{s.title}</h3>
			<p class="text-sm leading-relaxed text-muted-foreground">{s.text}</p>
			{#if soon}
				<div class="mt-1 flex flex-wrap items-center gap-2">
					<span class="pc-chip pc-chip--yellow pc-chip--sm">近日公開</span>
					{#if s.release}
						<span class="text-xs font-bold tabular-nums">{s.release}公開予定</span>
					{/if}
				</div>
			{/if}
		</div>
		<span
			class="mt-1 flex size-9 shrink-0 items-center justify-center rounded-full border border-(--pc-line) bg-[#faf9f7] transition-colors group-hover/svc:border-[#c0540a] group-hover/svc:bg-[#c0540a] group-hover/svc:text-white"
		>
			<ArrowRightIcon
				class="size-4 motion-safe:transition-transform motion-safe:group-hover/svc:translate-x-0.5"
			/>
		</span>
	</a>
</li>
