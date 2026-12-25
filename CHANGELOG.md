# @1sbc/ui

## 1.1.0

### Minor Changes

- サイドナビの共通枠 `Sidebar.AppShell` (`SidebarAppShell`) を追加します。ブランド・組織選択ヘッダー、モバイル時の自動クローズ、フッターのアカウント個人メニュー枠を共通化し、ナビ項目 (`children`)・組織切替メニュー (`headerMenu`)・アカウントドロップダウン項目 (`accountMenu`) を Snippet で差し込めます。

## 1.0.1

### Patch Changes

- Cloudflare向けのNativeSelectのref型を修正します。モバイルSidebarの案内を翻訳できるようにし、モバイルと展開中のSidebarではTooltipがEscape操作を妨げないようにします。Tabsの選択状態と向きに、既存のLumaスタイルが適用されるようにします。

## 1.0.0

- 固定したLumaレジストリの全63コンポーネントと、4つの構成例を提供します。
- Luma標準のスタイル、挙動、Interフォントを使用します。1SBCのオレンジとERPのブルーは、それぞれライト・ダークのテーマで切り替えられます。
- SvelteKitとAstroで利用できます。コンポーネントの実装と配色はカタログとStorybookで確認できます。
