<script lang="ts">
	import * as Field from '#lib/components/ui/field/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Spinner } from '#lib/components/ui/spinner/index.js';
	import { Skeleton } from '#lib/components/ui/skeleton/index.js';
	import * as Empty from '#lib/components/ui/empty/index.js';
	let saving = $state(false);
	let saved = $state(false);
	async function save() {
		saving = true;
		saved = false;
		await new Promise((resolve) => setTimeout(resolve, 400));
		saving = false;
		saved = true;
	}
</script>

<div class="grid gap-8 md:grid-cols-2">
	<Field.Group>
		<Field.Field
			><Field.Label for="state-normal">会社名</Field.Label><Input
				id="state-normal"
				value="株式会社ワンストップビジネスセンター 東京青山オフィス"
			/><Field.Description>長い日本語を含む通常の入力</Field.Description></Field.Field
		>
		<Field.Field data-invalid
			><Field.Label for="state-invalid">メールアドレス</Field.Label><Input
				id="state-invalid"
				value="example"
				aria-invalid="true"
				aria-describedby="state-error"
			/><Field.Error id="state-error">メールアドレスの形式を確認してください。</Field.Error
			></Field.Field
		>
		<Field.Field data-disabled
			><Field.Label for="state-disabled">管理番号</Field.Label><Input
				id="state-disabled"
				value="確定後に発行"
				disabled
			/></Field.Field
		>
		<Field.Field
			><Field.Label for="state-readonly">顧客番号</Field.Label><Input
				id="state-readonly"
				value="C-000123"
				readonly
			/><Field.Description>選択・コピーできる読み取り専用の情報</Field.Description></Field.Field
		>
	</Field.Group>
	<div class="flex flex-col gap-6">
		<div class="flex flex-wrap gap-3">
			<Button disabled>操作できません</Button><Button href="/" disabled>無効なリンク</Button><Button
				onclick={save}
				disabled={saving}
				aria-busy={saving}
				>{#if saving}<Spinner data-icon="inline-start" />保存中{:else}保存する{/if}</Button
			>
		</div>
		<p role="status">{saved ? '保存しました。' : '操作の結果をここに表示します。'}</p>
		<div role="status" aria-busy="true" aria-label="データを読み込み中" class="flex flex-col gap-3">
			<Skeleton class="h-5 w-3/4" /><Skeleton class="h-5 w-1/2" />
		</div>
		<Empty.Root
			><Empty.Header
				><Empty.Title>請求書がありません</Empty.Title><Empty.Description
					>新しい請求書を作成すると、ここに表示されます。</Empty.Description
				></Empty.Header
			><Empty.Content><Button variant="outline">請求書を作成</Button></Empty.Content></Empty.Root
		>
	</div>
</div>
