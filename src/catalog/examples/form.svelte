<script lang="ts">
	import { superForm } from 'sveltekit-superforms';
	import * as Form from '#lib/components/ui/form/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	const form = superForm({ email: '' }, { SPA: true, validators: false });
	const { form: values } = form;
</script>

<form onsubmit={(event) => event.preventDefault()} class="flex w-full flex-col gap-4">
	<Form.Field {form} name="email"
		><Form.Control>
			{#snippet children({ props })}<Form.Label>連絡先メールアドレス</Form.Label><Input
					{...props}
					type="email"
					bind:value={$values.email}
				/>{/snippet}
		</Form.Control><Form.Description>SvelteKit向けの高度なフォーム連携の見本です。</Form.Description
		><Form.FieldErrors /></Form.Field
	>
	<Form.Button>入力を確認</Form.Button>
</form>
