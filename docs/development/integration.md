# 1sbc.comとERPへの導入

本作業で既存アプリのファイル・依存・デプロイは変更していない。以下は移行手順。

## 配布物から試す

```sh
# uiリポジトリ
pnpm build:package
pnpm pack --pack-destination artifacts
# 消費するアプリのディレクトリで、作成されたtgzの実パスを指定
pnpm add /absolute/path/to/1sbc-ui-0.1.0.tgz
```

この状態でも独立したパッケージとしてimport可能。継続運用ではprivate registryにversion付きで公開し、各アプリにexact versionを指定する。現在はprivate:trueで誤公開を防いでいる。実registryの名前・認証・公開承認後に解除する。

共通のpeerはSvelte ^5.57.2 / Bits UI ^2.20.0 / Tailwind ^4.3.0。消費アプリに対応したTailwind Viteプラグインが必要。機能ごとのoptional peerは[一覧](component-dependencies.md)から追加する。

```css
@import 'tailwindcss';
@import '@1sbc/ui/theme.css';
```

以前の`shadcn-svelte/tailwind.css`、tw-animate-css、複製した意味トークンは共有theme.cssに集約する。アプリの業務スタイルとソース走査設定は保持する。ライブラリCSSに@sourceがあるので、深さに依存するnode_modules相対指定は不要。

```svelte
<script lang="ts">
	import { Button } from '@1sbc/ui/button';
	import * as Dialog from '@1sbc/ui/dialog';
</script>

<Button>確認する</Button>
```

Vite設定でリンク環境に多重runtimeが発生する場合は`resolve.dedupe: ['svelte', 'bits-ui']`を設定する。公開パッケージの検証ではtarballを使い、ローカルソースのaliasで成功したことを配布検証の代わりにしない。

## 実checkoutの確認結果

- 1sbc.com: ルートはAstro / Svelte islands。`apps/portal`はKit 3、`apps/ai-accounting`はKit 2。全てLuma/Lucide、テーマはルートsrc/styles/layout.cssと各アプリのsrc/routes/layout.css。appsはルートpnpm-workspace.yamlのpackagesとしてまだ登録されていないため、既存の別lockfile構成を無視してworkspace:*に置き換えない。
- ERP: Kit 3 / Luma / Lucide、テーマsrc/routes/layout.css。アプリ固有のdate-picker、select-control、multi-select-controlはそのまま維持し、内部のプリミティブimportから段階的に移す。
- Astroで全ての部品をhydrateする必要はない。インタラクティブな合成部品には`client:load`等を適切に付ける。SvelteKit専用FormはAstroに導入しない。

既存`#lib/components/ui/button/index.js`等を一度に全置換せず、元のindex.tsから`export * from '@1sbc/ui/button'`する橋渡しも利用できる。元の独自variantやローカル変更を比較してから移す。

ERP配色はSSR HTMLの`data-ui-theme="erp"`、オレンジ系は`1sbc`。暗色は同じhtmlにclass="dark"。ライブラリのAPIにアプリ名による挙動分岐を追加しない。
