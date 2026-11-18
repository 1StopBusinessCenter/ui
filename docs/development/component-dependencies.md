# 部品ごとの追加依存

Svelte/Bits UI/Tailwindは共通peer。以下は部品を利用するアプリで追加するoptional peer。正確な対応versionはpackage.jsonを参照。

| 部品             | 追加依存                                                      |
| ---------------- | ------------------------------------------------------------- |
| accordion        | @internationalized/date@^3.12.0                               |
| alert-dialog     | @internationalized/date@^3.12.0                               |
| aspect-ratio     | @internationalized/date@^3.12.0                               |
| avatar           | @internationalized/date@^3.12.0                               |
| calendar         | @internationalized/date@^3.12.0                               |
| carousel         | embla-carousel-svelte@^8.6.0, @internationalized/date@^3.12.0 |
| chart            | layerchart@^2.0.0                                             |
| checkbox         | @internationalized/date@^3.12.0                               |
| code-block       | shiki (highlighter利用時)                                     |
| collapsible      | @internationalized/date@^3.12.0                               |
| command          | @internationalized/date@^3.12.0                               |
| context-menu     | @internationalized/date@^3.12.0                               |
| dialog           | @internationalized/date@^3.12.0                               |
| drawer           | vaul-svelte@next                                              |
| dropdown-menu    | @internationalized/date@^3.12.0                               |
| form             | formsnap@^2.1.0, sveltekit-superforms@^3.0.0                  |
| hover-card       | @internationalized/date@^3.12.0                               |
| input-otp        | @internationalized/date@^3.12.0                               |
| label            | @internationalized/date@^3.12.0                               |
| menubar          | @internationalized/date@^3.12.0                               |
| message-scroller | @shadcn-svelte/primitives@^0.0.1                              |
| navigation-menu  | @internationalized/date@^3.12.0                               |
| pagination       | @internationalized/date@^3.12.0                               |
| popover          | @internationalized/date@^3.12.0                               |
| progress         | @internationalized/date@^3.12.0                               |
| questionnaire    | @shadcn-svelte/primitives@^0.0.1                              |
| radio-group      | @internationalized/date@^3.12.0                               |
| range-calendar   | @internationalized/date@^3.12.0                               |
| resizable        | paneforge@^1.0.2                                              |
| scroll-area      | @internationalized/date@^3.12.0                               |
| select           | @internationalized/date@^3.12.0                               |
| separator        | @internationalized/date@^3.12.0                               |
| sheet            | @internationalized/date@^3.12.0                               |
| sidebar          | @internationalized/date@^3.12.0                               |
| slider           | @internationalized/date@^3.12.0                               |
| sonner           | mode-watcher@^1.1.0, svelte-sonner@^1.2.0                     |
| switch           | @internationalized/date@^3.12.0                               |
| tabs             | @internationalized/date@^3.12.0                               |
| toggle-group     | @internationalized/date@^3.12.0                               |
| toggle           | @internationalized/date@^3.12.0                               |
| tooltip          | @internationalized/date@^3.12.0                               |
| trace            | @internationalized/date@^3.12.0                               |

例: `pnpm add @internationalized/date`をCalendar/RangeCalendar利用アプリに追加する。Chartは`pnpm add layerchart`、FormはSvelteKitアプリに`pnpm add formsnap sveltekit-superforms`。

optional peerは未使用の部品のために消費アプリへ全てインストールする必要はない。カタログ開発では全てdevDependenciesとして用意する。
