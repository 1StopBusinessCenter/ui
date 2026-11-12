<script lang="ts">
	import * as Table from '#lib/components/ui/table/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Label } from '#lib/components/ui/label/index.js';
	const rows = [
		{ name: '青山サンプル株式会社', amount: 12000 },
		{ name: '銀座サンプル合同会社', amount: 24000 },
		{ name: '新宿サンプル株式会社', amount: 18000 }
	];
	let query = $state('');
	let descending = $state(false);
	const filtered = $derived(
		rows
			.filter((r) => r.name.includes(query))
			.toSorted((a, b) => (descending ? b.amount - a.amount : a.amount - b.amount))
	);
</script>

<div class="flex w-full flex-col gap-4">
	<Label for="customer-filter">顧客名で絞り込み</Label><Input
		id="customer-filter"
		bind:value={query}
	/>
	<Table.Root
		><Table.Caption>サンプル請求一覧</Table.Caption><Table.Header
			><Table.Row
				><Table.Head>顧客名</Table.Head><Table.Head
					aria-sort={descending ? 'descending' : 'ascending'}
					><Button variant="ghost" onclick={() => (descending = !descending)}
						>請求額で並べ替え</Button
					></Table.Head
				></Table.Row
			></Table.Header
		><Table.Body>
			{#each filtered as row (row.name)}<Table.Row
					><Table.Cell>{row.name}</Table.Cell><Table.Cell
						>{row.amount.toLocaleString('ja-JP')}円</Table.Cell
					></Table.Row
				>{:else}<Table.Row
					><Table.Cell colspan={2}>一致する顧客がありません。</Table.Cell></Table.Row
				>{/each}
		</Table.Body></Table.Root
	>
	<p aria-live="polite">{filtered.length}件</p>
</div>
