# 調査と採用した方法

確認日: 2026-11-12。初期CLIはshadcn-svelte 1.8.0。実際のLumaレジストリは取得内容とSHA-256をupstream/lock.jsonに保存し、CLIのversion固定だけで上流内容まで固定できるとは扱わない。

| 公式資料                                                                                     | 採用内容                                                                                      |
| -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| [shadcn-svelte CLI](https://shadcn-svelte.com/docs/cli)                                      | Lumaを初期化し`add --all --yes`で公式の全63部品を取得。更新で自社コードを無条件に上書きしない |
| [Theming](https://shadcn-svelte.com/docs/theming)                                            | background/foregroundなど意味トークンを維持。部品ごとに色をハードコードしない                 |
| [Svelte packaging](https://svelte.dev/docs/kit/packaging)                                    | svelte-package、型定義、exports、CSSのsideEffects。配布tarballから実アプリをbuild             |
| [Tailwind source detection](https://tailwindcss.com/docs/detecting-classes-in-source-files)  | node_modulesの自動走査に依存せず、ライブラリCSS自身から@source指定                            |
| [DTCG Color 2025.10](https://www.designtokens.org/tr/2025.10/color/)                         | sRGB成分・alpha・hexを持つ共通トークン形式でデザインツールとの受け渡しを準備                  |
| [Svelte testing](https://svelte.dev/docs/svelte/testing)                                     | コンパイラ検査に加え実ブラウザで操作を検証                                                    |
| [Storybook accessibility](https://storybook.js.org/docs/writing-tests/accessibility-testing) | axeによる自動検査を失敗条件にし、キーボード・視覚確認を別途行う                               |
| [Storybook design integrations](https://storybook.js.org/docs/sharing/design-integrations)   | Figmaの対象ノードとStoryを対応させ、実装を共同確認する                                        |
| [shadcn-svelte Figma](https://shadcn-svelte.com/docs/figma)                                  | 公式紹介キットは出発点。現在のLumaの寸法・全状態との一致を自動的に保証しない                  |

registry:uiの63件とドキュメントにだけ存在する4つの構成レシピを区別する。新しい部品の追加はライブindexと保存indexの差分から明示的に取り込む。AI Elementsと画面Blocksのダウンロードは別スコープ。
