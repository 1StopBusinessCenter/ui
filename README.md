# @1sbc/ui

1SBCの共有Svelte UI。shadcn-svelte **Luma全63コンポーネント**と4つの組み合わせレシピを管理します。Svelte 5 / Tailwind CSS 4対応。

```sh
pnpm install --frozen-lockfile
pnpm dev            # 全コンポーネントのカタログ
pnpm storybook      # デザイナーとの確認、4テーマのStories
```

```svelte
<script lang="ts">
	import { Button } from '@1sbc/ui/button';
	import * as Dialog from '@1sbc/ui/dialog';
</script>

<Button>内容を確認</Button>
```

```css
/* アプリのグローバルCSS。TailwindのViteプラグインも必要です。 */
@import 'tailwindcss';
@import '@1sbc/ui/theme.css';
```

`<html data-ui-theme="erp">`でERPの補色ブルー、属性なし／`1sbc`でオレンジ系。`.dark`で明暗を切り替えます。テーマはPortal表示にも継承されます。

- [構成・API・依存関係](docs/architecture/library.md)
- [1sbc.com / ERPへの導入](docs/development/integration.md)
- [デザイナーとの協業](docs/design/collaboration.md)
- [テスト・画面差分](docs/development/testing.md)
- [上流更新・配布](docs/development/maintenance.md)
- [調査した公式資料](docs/architecture/research.md)

```sh
pnpm check && pnpm test
pnpm build && pnpm build-storybook
pnpm test:e2e
pnpm test:consumer
```

ライブラリはローカル作成済みです。npm/GitHub Packagesへの公開、既存アプリの移行は別工程です。Formは任意のSvelteKit連携。他の部品からは読み込まれません。
