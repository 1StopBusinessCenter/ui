<script lang="ts">
	import manifest from '../catalog/manifest.json';
	import { Input } from '#lib/components/ui/input/index.js';
	import { Label } from '#lib/components/ui/label/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	let query = $state('');
	const entries = $derived(
		manifest.filter((item) => item.title.toLowerCase().includes(query.toLowerCase()))
	);
</script>

<div class="grid gap-8 lg:grid-cols-[1fr_24rem]">
	<div class="flex flex-col gap-5">
		<p class="text-sm text-muted-foreground">1SBC のデザインシステム</p>
		<h1 class="text-3xl font-semibold tracking-tight sm:text-4xl">
			毎日の業務に、<br />ひとつの使いやすさ。
		</h1>
		<p class="text-base leading-7 text-muted-foreground">
			Webサイト、Portal、ERPで共有するコンポーネント。Lumaの形と操作を土台に、配色、状態、日本語の読みやすさを揃えます。
		</p>
		<div class="flex flex-wrap gap-2">
			<Badge>63 コンポーネント</Badge><Badge variant="secondary">4 レシピ</Badge><Badge
				variant="outline">2 配色 × 明暗</Badge
			>
		</div>
	</div>
	<Card.Root
		><Card.Header
			><Card.Title>顧客の招待</Card.Title><Card.Description
				>架空データを使った画面の見本</Card.Description
			></Card.Header
		><Card.Content
			><div class="flex flex-col gap-3">
				<Label for="demo-email">メールアドレス</Label><Input
					id="demo-email"
					type="email"
					placeholder="customer@example.com"
				/>
			</div></Card.Content
		><Card.Footer class="justify-between"
			><Button variant="outline">下書きを保存</Button><Button>招待内容を確認</Button></Card.Footer
		></Card.Root
	>
</div>
<section class="mt-12 flex flex-col gap-5" aria-labelledby="components-title">
	<div class="flex flex-wrap items-end justify-between gap-4">
		<a href="/states" class="text-primary underline">入力・操作の状態を見る</a>
		<h2 id="components-title" class="text-2xl font-semibold">コンポーネント一覧</h2>
		<div class="flex flex-col gap-2">
			<Label for="component-search">名前で検索</Label><Input
				id="component-search"
				type="search"
				bind:value={query}
				placeholder="Button, Dialog, Calendar…"
			/>
		</div>
	</div>
	<p aria-live="polite" class="text-sm text-muted-foreground">{entries.length}件</p>
	<div
		class="grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2 xl:grid-cols-4"
	>
		{#each entries as entry (entry.name)}<a
				class="flex items-center justify-between gap-3 bg-card p-5 hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
				href={`/components/${entry.name}`}
				><span class="font-medium">{entry.title}</span><span class="text-xs text-muted-foreground"
					>{entry.kind === 'recipe' ? 'レシピ' : 'Luma'}</span
				></a
			>{/each}
	</div>
	{#if !entries.length}<p>一致するコンポーネントがありません。</p>{/if}
</section>
