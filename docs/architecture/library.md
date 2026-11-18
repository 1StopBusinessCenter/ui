# ライブラリの構成

## 境界

`src/lib`が配布対象、`src/catalog`が見本、`src/routes`が確認用サイト。`svelte-package`で型定義を伴う`dist`を作り、`publint`とエントリーポイント検査を通す。ルーティング、API、認証、会計、個人情報はライブラリに持ち込まない。

全63部品は2026-11-12取得の公式`styles/luma/index.json`を基準にする。Combobox、Date Picker、Data Table、Typographyは独立したregistry:uiではないため、公式プリミティブの組み合わせ見本として管理する。AI Elements、Blocksの画面テンプレートは別カテゴリであり、本ライブラリのLuma部品一覧には含まない。旧Formも取り込み、SvelteKit用の任意連携として分離する。

## API

`@1sbc/ui/button`、`@1sbc/ui/dialog`の明示的なサブパスを使う。名前とProps、bind/ref、Snippet、data-slotはLumaを継承する。単体は`{ Button }`、複合部品は`* as Dialog`で読み込む。パッケージルートはutilsと型だけを公開し、ChartやFormをまとめて読み込まない。

`@1sbc/ui/theme.css`はTailwind 4用CSS。`@source`を配布ファイルの相対位置で指定するので、消費アプリ側にnode_modulesのパスを重複記載しない。Tailwind本体とそのViteプラグインは消費アプリが用意する。Preflightの重複を避けるためライブラリのtheme.cssはTailwind本体をimportしない。CSSをsideEffectsとして宣言する。フォントはアプリの責任とし、カタログだけNoto Sans JPをローカル配信する。

srcの内部importも相対パスにし、配布物には`#lib`、`$lib`、`$app`、`$env`を残さない。Chart、Carousel、Code Block等は必要なサブパスだけをimportする。コード強調の言語は遅延ロードする。

## 依存関係

Svelte、Bits UI、Tailwindはpeer。文脈を共有するSvelte/Bits UIの多重インストールを避ける。`clsx`、`tailwind-merge`、`tailwind-variants`、Lucide、アニメーションCSSは通常依存。

高度な部品の依存はoptional peerとして、それぞれ利用するアプリに追加する。実際の必要バージョンはpackage.json、部品ごとの一覧は`docs/development/component-dependencies.md`を参照。Formはformsnap / sveltekit-superforms 3を使うSvelteKit用拡張。SvelteKit 2のアプリにForm連携を導入する場合は互換性を別途確認し、必要なら当該アプリの既存フォームを維持する。通常のField/Input/Labelはフレームワーク非依存。

## 自社変更

意味トークンと明暗・ブランド選択、日本語のフォントスタック、入力面と境界線、読みやすいタブ文字、ハイコントラストのコード強調、ScrollArea・Table・Attachment.Groupのフォーカス、SliderのthumbLabel、Bubble.Reactionsのgroup役割、意味トークンによるホバー色、Sonnerの明示theme Props、無効なリンク型Buttonの表示・操作抑止を持つ。上流の形やAPIを保ちながら実ブラウザ検査の問題を修正する。

Table.Rootの`scrollAreaLabel`とAttachment.Groupの`aria-label`でスクロール領域名をローカライズする。

Sidebar.Rootの `mobileTitle`／`mobileDescription` とSidebar.Triggerの `label` で表示先の言語を指定できる。メニューのツールチップはデスクトップでサイドバーを折りたたんだ時に表示する。

Sliderの`thumbLabel`は文字列または`(index) => string`。範囲入力では各つまみに異なる意味の名前を渡す。全Propsを独自ラッパーで再定義しない。アプリ固有のDatePicker・SelectControl等はアプリ側で合成し、複数アプリで必要なものを個別に昇格させる。
