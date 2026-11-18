# 1sbc.comとERPへの導入

社内アプリは [GitHub Release](https://github.com/1StopBusinessCenter/ui/releases) のタグとコミットを固定し、使用するSvelte部品・関連utils・ライセンスを取り込む。Releaseを取る環境だけで、この非公開リポジトリへの読取権限を使う。

ERPでは既存のimportを維持してプリミティブから移す。[ERPの取込手順](https://github.com/1StopBusinessCenter/erp/blob/main/docs/development/shared-ui.md) と [移行Issue](https://github.com/1StopBusinessCenter/erp/issues/82) を参照。テーマの適用はアプリごとに画面と操作を確認する。

## ローカルのパッケージ検証

```sh
# uiリポジトリ
pnpm build:package
pnpm pack --pack-destination artifacts
# 消費するアプリのディレクトリで、作成されたtgzの実パスを指定
pnpm add /absolute/path/to/1sbc-ui-1.0.0.tgz
```

パッケージ形式のSSRやCSS検証にはローカルtarballを使う。社内配布にnpmレジストリへの登録は不要。

共通のpeerはSvelte ^5.57.2 / Bits UI ^2.20.0 / Tailwind ^4.3.0。消費アプリに対応したTailwind Viteプラグインが必要。機能ごとのoptional peerは[一覧](component-dependencies.md)から追加する。

```css
@import 'tailwindcss';
@import '@1sbc/ui/theme.css';
```

共有theme.cssにはアニメーションCSS・意味トークン・配布物用の `@source` を含む。アプリがテーマを切り替える際は、既存の業務スタイルとソース走査設定を確認する。

```svelte
<script lang="ts">
	import { Button } from '@1sbc/ui/button';
	import * as Dialog from '@1sbc/ui/dialog';
</script>

<Button>確認する</Button>
```

Viteのローカルリンク環境に多重runtimeが発生する場合は`resolve.dedupe: ['svelte', 'bits-ui']`を設定する。

Sidebarのメニューツールチップを使う場合、`tooltipContentProps`の`escapeKeydownBehavior: 'defer-otherwise-close'`で、モバイルのシートをEscapeで閉じる操作を優先できる。

## 実checkoutの確認結果

- 1sbc.com: ルートはAstro / Svelte islands。`apps/portal`はKit 3、`apps/ai-accounting`はKit 2。全てLuma/Lucide、テーマはルートsrc/styles/layout.cssと各アプリのsrc/routes/layout.css。appsはルートpnpm-workspace.yamlのpackagesとしてまだ登録されていないため、既存の別lockfile構成を無視してworkspace:*に置き換えない。
- ERP: Kit 3 / Luma / Lucide、テーマsrc/routes/layout.css。アプリ固有のdate-picker、select-control、multi-select-controlはそのまま維持し、内部のプリミティブimportから段階的に移す。
- Astroで全ての部品をhydrateする必要はない。インタラクティブな合成部品には`client:load`等を適切に付ける。SvelteKit専用FormはAstroに導入しない。

既存のimportは、元のindex.tsから取り込んだコンポーネントを再エクスポートして維持できる。独自variantと既存の操作を比較してから移す。

ERP配色はSSR HTMLの`data-ui-theme="erp"`、オレンジ系は`1sbc`。暗色は同じhtmlにclass="dark"。ライブラリのAPIにアプリ名による挙動分岐を追加しない。
