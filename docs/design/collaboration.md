# デザイナーと一緒に改良する

既存のLumaを共同で改良する。Figmaと別の独立したUIフレームワークを作らない。Storybookの実部品を「現在実装されている形」、tokens.jsonを「共通の色・文字・寸法」の原本とする。

## UI実装・デザイン変更の流れ

アプリ画面のデザイン案は `ui` リポジトリではなく、**それぞれのアプリリポジトリ (`1sbc.com` / `erp` 等) の Storybook** で進める。`ui` リポジトリにアプリ固有のフルページ・商材LP・画像資産は持ち込まない。

1. **各アプリリポジトリでデザイン案を出す**
   - 対象アプリの Storybook で、既存の共通部品 (`src/lib/components/ui/*`) を土台にして画面を組む。
   - 見た目や状態を変えたいときは、生HTMLや独自CSSで部品を作り直さず、既存部品に対する variant / class の上書きとしてデザイン案を出す。
2. **採用されたら `ui` リポジトリを修正して取り込む**
   - レビューで採用が決まった共通変更 (トークン、既存部品の新規 variant・サイズ・状態、共通化すべき新部品) は、`1StopBusinessCenter/ui` の `src/lib/tokens.json` や `src/lib/components/ui/*` に実装する。
   - 更新後、各アプリ側で `pnpm ui:sync` (またはリリース更新) により取り込み、手順1で入れた一時的な上書きを公式の variant / トークンへ置き換える。
3. **例外的なデザインだけは個別上書き `class` にする**
   - プロモーションLP固有の演出など、他画面へ横展開しない・共通部品に混ぜるべきでない例外に限り、アプリ側の個別 `class` 上書きとして残す。
   - 例外であっても、トークン・ダークモード・アクセシビリティ (コントラスト・キーボード操作) を壊すグローバル上書きは避ける。

## 見本を共有する

`pnpm storybook` で全63コンポーネントと4レシピを確認できる。各見本に Default / Dark / ERP / ERPDark の4つの Story がある。ツールバーでブランドと明暗も変更できる。カタログも同じ Example.svelte を表示する。社内共有は build-storybook の静的成果物を利用する。公開URLや外部サービスへの送信はまだ行っていない。

[公式紹介Figmaキット](https://shadcn-svelte.com/docs/figma) をコピーして 1SBC 用ライブラリを作成できる。ただし紹介キットが現在の Luma と同じ余白・形・全状態を持つとは限らない。実装を横に置いて照合する。

## Figmaと実装の対応

`docs/design/component-map.json` の component/Story ID に Figma の node URL と担当を追加する。現在の URL と担当は未割当。`src/lib/tokens.json` は DTCG 形式で export できる。利用する Figma プラグインの DTCG 色形式サポートを確認して取り込み、Light/Dark × 1SBC/ERP の Variables mode へ対応させる。Figma API との自動双方向同期を実装したものではない。

例: Button に variant (`default`/`outline`/`secondary`/`ghost`/`destructive`/`link`)、size、状態を作る。複合部品は `Dialog.Root`/`Trigger`/`Content`/`Title` 等の階層を保ち、操作・フォーカス移動も Story と照合する。React 用キットの Props をそのまま Svelte の API として採用しない。

## 部品を `ui` へ取り込むときの確認手順

1. 対象部品・目的・影響する画面を確認する。
2. 採用されたデザイン案 (各アプリの Storybook / Figma) から、変更すべきトークン・variant・状態・操作ラベル・長い日本語を整理する。
3. `src/lib/tokens.json` または `src/lib/components/ui/*` の variant を修正し、`ui` 側の Story とテストを更新する。
4. 同じ Story URL・画面差分を確認し、関連テスト (`pnpm check && pnpm test`) を通す。初期スクリーンショットの生成はデザイン承認とは区別する。
5. API や見た目の影響を Changeset に記載してリリースし、各アプリへ取り込んで一時的な上書きを削除する。

確認状態は default/hover/focus/active/disabled/invalid/read-only/required/loading/empty/long-content。overlay は open/close、Escape、Tab/Shift+Tab、フォーカス復帰、画面幅 375px を含める。日付、数値、社名、日本語入力や IME も確認する。全ての部品が全状態を持つわけではないため、適用外は理由を残す。

自動 axe で検査できないスクリーンリーダーの体験、実際の指での操作、デザイナーによる全状態の承認は人の確認として残す。
