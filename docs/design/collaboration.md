# デザイナーと一緒に改良する

既存のLumaを共同で改良する。Figmaと別の独立したUIフレームワークを作らない。Storybookの実部品を「現在実装されている形」、tokens.jsonを「共通の色・文字・寸法」の原本とする。

## 見本を共有する

`pnpm storybook`で全63コンポーネントと4レシピを確認できる。各見本にDefault / Dark / ERP / ERPDarkの4つのStoryがある。ツールバーでブランドと明暗も変更できる。カタログも同じExample.svelteを表示する。社内共有はbuild-storybookの静的成果物を利用する。公開URLや外部サービスへの送信はまだ行っていない。

[公式紹介Figmaキット](https://shadcn-svelte.com/docs/figma)をコピーして1SBC用ライブラリを作成できる。ただし紹介キットが現在のLumaと同じ余白・形・全状態を持つとは限らない。実装を横に置いて照合する。

## Figmaと実装の対応

`docs/design/component-map.json`のcomponent/Story IDにFigmaのnode URLと担当を追加する。現在のURLと担当は未割当。`src/lib/tokens.json`はDTCG形式でexportできる。利用するFigmaプラグインのDTCG色形式サポートを確認して取り込み、Light/Dark × 1SBC/ERPのVariables modeへ対応させる。Figma APIとの自動双方向同期を実装したものではない。

例: Buttonにvariant（default/outline/secondary/ghost/destructive/link）、size、状態を作る。複合部品はDialog.Root/Trigger/Content/Title等の階層を保ち、操作・フォーカス移動もStoryと照合する。React用キットのPropsをそのままSvelteのAPIとして採用しない。

## 一つの変更の進め方

1. 対象部品・目的・影響する画面を選ぶ。最初は一覧、入力、詳細の3画面で試す。
2. デザイナーがFigmaの変更箇所とトークン・variant・状態を示す。機能要件、操作ラベル、長い日本語も含める。
3. エンジニアがtokensまたは既存Lumaのvariantを修正し、Storyを更新する。各画面のclass上書きで解決しない。
4. 同じStory URL、Figma node、画面差分を両者で確認し、関連テストを通す。初期スクリーンショットの生成はデザイン承認とは区別する。
5. APIや見た目の影響をChangesetに記載し、消費アプリで確認してからversionを上げる。

確認状態はdefault/hover/focus/active/disabled/invalid/read-only/required/loading/empty/long-content。overlayはopen/close、Escape、Tab/Shift+Tab、フォーカス復帰、画面幅375pxを含める。日付、数値、社名、日本語入力やIMEも確認する。全ての部品が全状態を持つわけではないため、適用外は理由を残す。

自動axeで検査できないスクリーンリーダーの体験、実際の指での操作、デザイナーによる全状態の承認は人の確認として残す。
