# ADR: Lumaを社内共有パッケージとして管理する

- 日付: 2026-11-12
- 状態: 本リポジトリの初期実装で採用

## 背景

1sbc.comにはAstroと複数のSvelteKitアプリがあり、ERPは別リポジトリにある。Lumaの部品とブランドCSSが各アプリに複製されている。既存Lumaを改良し、デザイナーと共通の見本を持つ必要がある。

## 決定

公式ソースを全件取り込んだ`@1sbc/ui`を所有し、svelte-packageで型付き配布する。主な利用方法はversionを固定したパッケージimport。独自registryによる各アプリへの再コピーは標準経路にしない。これにより自社変更と修正が一箇所で管理でき、アプリごとに更新タイミングを選べる。

明示的なcomponentサブパスとoptional peerにより重い部品・SvelteKit専用Formを分離する。ブランドと明暗はCSSトークンで切り替える。カタログとStorybookは同じExample.svelteを使う。StorybookはFormの見本のためSvelteKitの公式モックを持つframeworkを利用するが、配布コードにはSvelteKit runtimeを含めない。

## 代替案と影響

各アプリにコピーすると上流更新と自社修正のドリフトが続く。単一の巨大なJS/CSSバンドルは不要なChart/Formを巻き込む。Git依存のprepare実行は再現性と配布物の確認に不向き。共有パッケージでは破壊的API変更のversion管理、Tailwindのソース検出、peerの互換性検査が必要になる。

## 配布ゲート

ローカルtarballをSvelteKit/Astroに導入する試験を必須とする。GitHub Packages等への公開と既存アプリの実移行は、このADRの採用だけでは実施されない。
