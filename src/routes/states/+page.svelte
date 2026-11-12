<script lang="ts">
	import States from '../../catalog/states.svelte';
</script>

<svelte:head><title>状態の見本 | 1SBC UI</title></svelte:head>
<div class="flex flex-col gap-6">
	<a href="/" class="text-primary underline">コンポーネント一覧へ</a>
	<h1 class="text-3xl font-semibold">入力・操作・通知の状態</h1>
	<p class="text-muted-foreground">
		通常、エラー、無効、読み取り専用、処理中、完了、データなしを同じ基準で確認します。
	</p>
	<States />
</div>
