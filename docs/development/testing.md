# 検証

Node 24以上、packageManagerに記載したpnpmを使う。ブラウザは`pnpm exec playwright install chromium`で用意する。

| コマンド                        | 確認する内容                                                                                       |
| ------------------------------- | -------------------------------------------------------------------------------------------------- |
| pnpm check                      | 全配布部品・見本のSvelte/TypeScript診断                                                            |
| pnpm test                       | 保存した上流ファイルのhash、全63件の導入・export・Story・4レシピ、生成CSS、4テーマの色コントラスト |
| pnpm build                      | svelte-package、publint、全exports、配布物のアプリalias禁止、静的カタログのSSR/build               |
| pnpm build-storybook            | 同じ67見本・4テーマのStorybook build                                                               |
| pnpm test:e2e --project desktop | 67見本×4テーマのDOM・axe、ページ例外、検索とテーマ切替、操作テスト                                 |
| pnpm test:e2e --project mobile  | Chromiumのモバイルサイズで67見本×4テーマのDOM・axeと操作                                           |
| pnpm test:visual                | 各見本×4テーマの画像回帰                                                                           |
| pnpm test:consumer              | 実tarballを別ディレクトリのSvelteKit/Astroにinstallし、型・SSR・hydration・CSS・Portalテーマを確認 |

カタログのURLテーマはheadの初期処理で最初の描画前に適用し、フォントと描画が完了してから検査する。

画像比較は固定日時、固定ブラウザ、ローカル配信フォント、reduced-motionで再現性を確保する。画像を更新する場合はCIと同じPlaywrightコンテナを使い、`pnpm test:visual --update-snapshots`で生成した候補を確認する。Playwrightを更新するときはCIのコンテナタグも合わせて更新する。

初期基準画像は実装時点の回帰基準であり、デザイナーによる全状態の承認ではない。デフォルトの自動axeは閉じたoverlay内容を検査しないため、開いたDialogを別途検査する。部品の変更時には対象の開閉状態・選択状態を追加する。ブラウザの全種類・スクリーンリーダー・全variant/全Propsの組み合わせを網羅したとは扱わない。

固定したLumaのSliderではつまみのアクセシブル名を指定できないため、Slider見本だけaxeの`aria-input-field-name`を除外する。キー操作による値の変更は別途検査する。

traceとHTML reportを失敗時の証跡にする。外部データは使わず、見本は架空データとローカル画像。実際の消費アプリの実移行と本番受入は別の検証になる。
