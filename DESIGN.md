# 1SBC UI

Lumaの既存構造とAPIを基礎にする。業務用アプリと顧客Portalの共通部品を、同じ操作と意味トークンで整える。

- 原本はsrc/lib/tokens.json。1SBCオレンジ系とERP補色ブルー、それぞれ明暗を持つ。
- ブランド色は#eb821c。操作は読める濃いオレンジ、ERPはブルーの派生色を使う。色の実装値はtokens.jsonに集約する。
- 日本語を読む業務画面として、Noto Sans JP、Hiragino、Yu Gothic等のスタックを使う。表の数字はtabular-numsを利用する。
- Lumaの丸み・余白・複合部品APIを保つ。layout classはアプリで、色と文字や部品の見た目は共有トークンとvariantで調整する。
- 装飾より情報と操作を優先する。読める補足、見えるフォーカス、ラベル、disabled/invalid/empty/loadingを確認する。
- カタログは「使える部品を探す」ために検索付き一覧と一部品一画面を用意する。Storybookと同じ実部品の見本を表示する。

既知の範囲: Figma連携は対応表とDTCG exportの準備段階。デザイナーの採用、既存アプリへの移行、本番反映はこのリポジトリの実装完了とは別に確認する。
