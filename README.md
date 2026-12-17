# みらい議会＠米沢市

いわき市版を基にした非公式サイトです。[米沢市議会の議決結果](https://www.city.yonezawa.yamagata.jp/gikai/teirei_rinji_kaigi/teireikai/8575.html)と[12月提出予定議案](https://www.city.yonezawa.yamagata.jp/soshiki/12/1037/5/teireikai/result/R8/10909.html)から令和8年の6会議146件を収録。報告・請願・発議等を含み、12月分の結果は未確認です。3月の議第25号は本会議の結果一覧に記載がないため件数に含めていません。

データは web/src/features/bills/shared/yonezawa-bills.json で管理します。背景画は掬茶さん撮影の[Uesugi Shrine 20250713a](https://commons.wikimedia.org/wiki/File:Uesugi_Shrine_20250713a.jpg)をもとに生成AIで新緑の参道に米沢牛のすき焼きを加えた水彩画風の作品です。原写真と背景画（approach.jpg）のライセンスは[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)です。公開前にソース公開先とライセンスを確認してください。

## ローカルで確認

Node.js 24 と pnpm 11 を使います。

```sh
pnpm install --frozen-lockfile
pnpm --filter web dev
```

開発サーバーは `http://localhost:3002` です。`pnpm --filter web build` で静的ファイルを `web/out` に出力します。Supabase や AI サービスの設定は不要です。

## Vercelの設定

リポジトリ直下からのデプロイにはルートの vercel.json を使用します。Node.js 24.x、Framework Preset は Other を選択します。派生版ではソースURLを変更してください。以下は web ディレクトリからデプロイする場合の手順です。

米沢市版の GitHub リポジトリを新規 Vercel プロジェクト `mirai-gikai-yonezawa` に取り込みます。Root Directory は `web`、Framework Preset は Other（静的配信）、Node.js Version は 24.x です。モノレポ内の共有パッケージを読み込めるよう、Root Directory の外のソースをビルドに含めます。

ビルドコマンドと出力先は `web/vercel.json` にあります。本番環境の `NEXT_PUBLIC_SOURCE_REPOSITORY` には実際にデプロイする米沢市版の公開ソースリポジトリ URL を指定します。公開 URL を明示する場合は `NEXT_PUBLIC_WEB_URL` を設定します。

