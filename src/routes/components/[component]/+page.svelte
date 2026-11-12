<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	let { data } = $props();
</script>

<svelte:head><title>{data.entry.title} | 1SBC UI</title></svelte:head>
<div class="flex flex-col gap-6">
	<a href="/" class="text-sm text-primary underline underline-offset-4">コンポーネント一覧へ</a>
	<div class="flex flex-wrap items-center justify-between gap-4">
		<div>
			<h1 class="text-3xl font-semibold">{data.entry.title}</h1>
			<p class="mt-2 text-muted-foreground">
				配色と明暗を切り替えて、同じ部品の見え方を確認できます。
			</p>
		</div>
		<Button href={data.entry.docs} variant="outline" target="_blank" rel="noreferrer"
			>公式ドキュメント<span class="sr-only">（新しいタブで開く）</span></Button
		>
	</div>
	<Card.Root
		><Card.Header
			><Card.Title>実装の見本</Card.Title><Card.Description
				>実際のLumaコンポーネントを表示しています。入力やメニューの操作を試せます。</Card.Description
			></Card.Header
		><Card.Content
			><div
				data-testid="component-preview"
				class="flex min-h-72 w-full items-center justify-center overflow-x-auto rounded-lg border bg-background p-6"
				lang="en"
			>
				{#key data.entry.name}<data.Example />{/key}
			</div></Card.Content
		></Card.Root
	>
	<div class="flex flex-col gap-3">
		<h2 class="text-lg font-semibold">利用方法</h2>
		<pre class="rounded-lg bg-muted p-4 text-sm whitespace-pre-wrap break-all"><code
				>{data.entry.kind === 'component'
					? `import * as ${data.entry.title.replaceAll(' ', '')} from '@1sbc/ui/${data.entry.name}';`
					: '公式プリミティブを組み合わせるレシピです。src/catalog/examples を参照してください。'}</code
			></pre>
		<p class="text-sm text-muted-foreground">
			単体コンポーネントは名前付きインポートを利用します。APIは各コンポーネントのindex.tsで確認できます。FormはSvelteKit専用の追加連携です。
		</p>
	</div>
</div>
