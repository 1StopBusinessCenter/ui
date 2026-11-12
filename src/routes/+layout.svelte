<script lang="ts">
	import '../catalog/catalog.css';
	import { onMount } from 'svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Label } from '#lib/components/ui/label/index.js';
	import * as NativeSelect from '#lib/components/ui/native-select/index.js';
	import { Toaster } from '#lib/components/ui/sonner/index.js';
	let { children } = $props();
	let brand = $state('1sbc');
	let mode = $state('light');
	let themeRevision = 0;
	function applyTheme() {
		const revision = ++themeRevision;
		document.documentElement.dataset.catalogReady = 'false';
		document.documentElement.dataset.uiTheme = brand;
		document.documentElement.classList.toggle('dark', mode === 'dark');
		void document.fonts.ready
			.then(
				() =>
					new Promise<void>((resolve) =>
						requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
					)
			)
			.then(() => {
				if (revision === themeRevision) document.documentElement.dataset.catalogReady = 'true';
			});
	}
	onMount(() => {
		const query = new URL(location.href).searchParams;
		brand = query.get('theme') === 'erp' ? 'erp' : '1sbc';
		mode = query.get('mode') === 'dark' ? 'dark' : 'light';
		applyTheme();
	});
</script>

<svelte:head
	><title>1SBC UI — コンポーネントライブラリ</title><meta
		name="description"
		content="1SBCの共通UI。Lumaの全コンポーネントを、同じデザインと操作基準で。"
	/></svelte:head
>
<a href="#main" class="sr-only focus:not-sr-only focus:p-4">本文へ移動</a>
<header class="border-b bg-card">
	<div class="flex flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-8">
		<a href="/" class="flex items-center gap-3 font-semibold"
			><span class="rounded-full bg-primary px-3 py-2 text-primary-foreground">1SBC</span><span
				>UI ライブラリ</span
			></a
		>
		<div class="flex flex-wrap items-center gap-3">
			<Label for="brand-theme">配色</Label>
			<NativeSelect.Root id="brand-theme" bind:value={brand} onchange={applyTheme}>
				<NativeSelect.Option value="1sbc">1SBC オレンジ</NativeSelect.Option><NativeSelect.Option
					value="erp">ERP 補色ブルー</NativeSelect.Option
				>
			</NativeSelect.Root>
			<Button
				variant="outline"
				onclick={() => {
					mode = mode === 'dark' ? 'light' : 'dark';
					applyTheme();
				}}
				aria-pressed={mode === 'dark'}>ダークモード</Button
			>
		</div>
	</div>
</header>
<main id="main" class="px-4 py-8 sm:px-8">{@render children()}</main>
<Toaster theme={mode === 'dark' ? 'dark' : 'light'} />
<footer class="border-t px-4 py-6 text-sm text-muted-foreground sm:px-8">
	1StopBusinessCenter · shadcn-svelte Luma · 実装とデザインの共通見本
</footer>
