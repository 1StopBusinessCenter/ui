# 配色とデザイントークン

`src/lib/tokens.json`でDTCG形式の配色とLuma既定の寸法・フォントを定義する。`pnpm tokens`で`src/lib/styles/theme.css`を生成する。`pnpm tokens:check`は生成結果の差分、テストは色のhexとsRGB成分の一致、文字・操作境界のコントラストを検証する。

| アプリ配色 | ルート属性                             | ブランド色 | 通常のPrimary / 暗色時 |
| ---------- | -------------------------------------- | ---------- | ---------------------- |
| 1SBC       | 属性なし、または`data-ui-theme="1sbc"` | `#eb821c`  | `#a84708` / `#ffb36b`  |
| ERP        | `data-ui-theme="erp"`                  | `#1c85eb`  | `#075caa` / `#82c3ff`  |

ERPテーマはオレンジの補色ブルー #1c85eb を基準に進める方針を2026-11-12にユーザー確認済み。操作色はコントラストを満たす派生色を使う。既存ERPアプリへの適用は別工程。

ブランド色はbrand、文章や操作にはprimaryを使う。元の明るいオレンジを白文字・リンクにそのまま使うとコントラストが不足するため、通常の操作は濃い派生色を使う。ブランド色と操作色を混同しない。

```html
<html lang="ja" data-ui-theme="erp" class="dark"></html>
```

明暗とブランドは独立。アプリのSSR HTMLに初期テーマを指定する。利用者の保存設定で動的変更する場合もdocument.documentElementの属性とclassを変更する。Dialog/Popover/SheetがbodyへPortalされても同じ値が継承される。ローカルなdivだけのテーマ切替は公開契約に含めない。

追加アプリはテーマ名を増やし、全意味トークンを定義する。コンポーネントに`isERP`等のフラグやアプリ名を埋め込まない。primary、foreground、input、ring、chart、sidebar等は既存の意味名を共通利用し、画面で直接の色クラスを追加しない。
