# 更新と配布

## 上流追従

`upstream/luma/index.json`と各JSON、ドキュメント、licenseを取得時点で保存し、upstream/lock.jsonにSHA-256を記録する。これは当時の配布物の固定であり、永続的な上流URLの不変性を主張しない。`pnpm inventory:check`はネットワークなしで固定資料と全件対応を検査する。

新しい上流を確認する時は別の一時ディレクトリに同じCLIを使って初期化・取得し、部品の追加・依存・API・CSSの差分を確認する。通常の開発中に`add --all --overwrite`を実行しない。既存Lumaへの自社変更はarchitecture/library.mdに記録し、機械的な上書きから守る。

公式部品が追加された場合はsrc/lib、exports、inventory、Example、4つのStory、依存一覧、Figma対応表、テストを同じ変更で追加する。`scripts/catalog.mjs`は初期生成用で、再実行すると生成Storyを更新し、既存のFigma URL・担当は保持する。再生成時も差分を確認する。

## version管理

Changesetsを導入している。変更を`pnpm changeset`で記録し、Props/exportsの破壊的変更はmajor、互換機能はminor、修正はpatch。0.x期はminorに破壊的変更を含める場合も変更点と移行手順を明記する。見た目の変更もスクリーンショットと消費アプリへの影響を書く。

配布物は`pnpm pack`で作る。publish前に全チェック、利用者側tarball試験、ライセンス表記、versionとchangelogを確認する。現在はpackage.jsonのprivate:trueによりpublishをブロックする。registryと管理者・認証・公開運用を決めてから解除する。現在の@1sbc/uiはローカル配布名で、公開先registryは未設定。npmではscopeの管理権限を確認し、GitHub Packagesを使う場合はGitHub organizationに一致するscope名へ調整する。

GitHub Actionsはチェックと静的成果物の生成までを行い、自動公開・自動デプロイは行わない。既存1sbc.com/ERPへの導入は各アプリのPRでversionを更新し、実画面の確認後に段階的に行う。rollbackは以前のpackage versionとthemeの組み合わせへ戻す。
