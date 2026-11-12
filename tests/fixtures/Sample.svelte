<script lang="ts">
	import { Button } from '@1sbc/ui/button';
	import * as Dialog from '@1sbc/ui/dialog';
	import { Input } from '@1sbc/ui/input';
	import { Label } from '@1sbc/ui/label';
	let count = $state(0);
</script>

<h1>パッケージ利用テスト</h1>
<Button onclick={() => count++}>カウント {count}</Button>
<Dialog.Root
	><Dialog.Trigger>入力を開く</Dialog.Trigger><Dialog.Content
		><Dialog.Title>顧客の入力</Dialog.Title><Dialog.Description
			>配布パッケージを利用した確認用フォーム。</Dialog.Description
		><Label for="customer">顧客名</Label><Input id="customer" /><Dialog.Close>閉じる</Dialog.Close
		></Dialog.Content
	></Dialog.Root
>
