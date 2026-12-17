<script lang="ts">
	import PortalShell from './portal-shell.svelte';
	import RecommendationCard from './recommendation-card.svelte';
	import { recommendations } from './recommendations.js';
</script>

<PortalShell current="ホーム" crumbs={[{ label: 'ホーム' }, { label: 'おすすめ情報' }]}>
	<h1 class="text-2xl font-semibold">おすすめ情報</h1>
	<section class="flex flex-col gap-4" aria-labelledby="rec-member">
		<h2 id="rec-member" class="text-base font-semibold">会員向けおすすめ</h2>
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
	</section>
</PortalShell>
