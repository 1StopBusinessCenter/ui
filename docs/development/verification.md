# 初期実装の検証記録

確認日: 2026-11-12。ローカルNode v26.13.0 / pnpm 12.18.0 / Playwright Chromium。GitHub Actionsは設定済みだが、リモート実行はしていない。

| 検証                | 結果                                                                                                                           |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Svelte / TypeScript | エラー0・警告0                                                                                                                 |
| Prettier            | 全対象ファイル合格                                                                                                             |
| 上流・全件対応      | 保存ファイルのSHA-256、Luma全63件のソース・export・Story、4レシピを確認                                                        |
| トークン            | 4テーマの文字・操作境界コントラストとDTCG色成分の8テスト合格                                                                   |
| 配布                | svelte-package、publint、69エントリーポイント、内部importと同梱CSS検査に合格                                                   |
| Desktop             | 278ケース合格。67見本×4テーマのaxe・実行時エラー検査、検索、操作を含む                                                         |
| Mobile              | 同じ67見本×4テーマ、検索、操作の278ケース合格                                                                                  |
| 画像回帰            | 67見本×4テーマ、268枚の比較に合格。初期画像生成後に更新なしで比較                                                              |
| 操作の安定性        | hydration完了とSelectのハイライトを待ってからキー入力。モバイル操作9ケース、Selectのデスクトップ/モバイル計6回の再検証にも合格 |
| Storybook           | build成功。全67見本の実ブラウザ表示、4テーマglobals、Toastの操作に合格                                                         |
| SvelteKit消費試験   | 別ディレクトリに実tarballをinstallし、型、SSR、hydration、CSS、Portalテーマを確認                                              |
| Astro消費試験       | 別ディレクトリに実tarballをinstallし、SSR、Svelte islandのhydration、CSS、Portalテーマを確認                                   |
| 任意依存の分離      | 消費試験ではChart/Form等の任意peerを入れず、Button/Dialog/Inputを利用できることを確認                                          |

ブラウザ検査はプロジェクト単位で実行し、Desktop 278 + Mobile 278 + Visual 268 = 824ケース。横スクロール領域は自動axeに加えてArrowRightで実際に移動できることを確認した。画像はカタログ全体、モバイルの状態見本、Field/Calendar/Code Block/Tableなどを目視確認した。初期の画像基準は回帰用であり、デザイナーによる全状態の承認ではない。

Gitリポジトリには初回コミットがないため、ChangesetsのHEAD/main差分比較はまだ実行できない。初回コミットとmain基準の確立後にchangeset statusとリモートCIを確認する。パッケージ公開、既存1sbc.com・ERPへの実移行、本番受入、実Figmaへの接続、スクリーンリーダーと実機Safari/Firefoxの確認は実施していない。
