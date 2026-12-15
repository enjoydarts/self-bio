# minoru.bio

Minoru Kitayama の個人ポートフォリオです。Astro と TypeScript で静的 HTML を生成します。

## ローカル開発

Node.js 22.12.0 以上が必要です。

```sh
npm ci
npm run dev
npm run build
npm test
npm run preview
```

`npm run check` で Astro の型チェックを単独実行できます。`npm test` は直前のビルド出力も検査します。

## コンテンツを更新する

| 更新内容 | 編集先 |
| --- | --- |
| プロフィール、連絡先、各セクションの日英コピー | `src/lib/site.ts` |
| プロジェクト、技術構成、関連記事、画像の代替テキスト | `src/lib/server/projects.ts` |
| 記事取得先と表示順 | `src/lib/server/writing.ts` |
| 外部サービスに接続できないときに使う掲載記事 | `src/content/writing.json` |

プロジェクトを追加するときは、一意のスラッグ、日英の説明、公開可否、表示順を指定します。`visibility: 'public'` の項目から、一覧、日英の詳細ページ、サイトマップ、OG 画像が生成されます。大きく見せるプロジェクトには `featured: true` を指定してください。公開前の画像や添付ファイルは、静的に配信される `public/` に置かないでください。

既存の製品画像は `public/images/projects/` にあります。Linkrovia は公式リポジトリのサンプル画面を使用しています。Vistink は開発者の公開記事に掲載されたサンプル画面を使用しています。Inter は SIL Open Font License で、ライセンスは `public/fonts/OFL-Inter.txt` にあります。

記事取得はビルド時に Blog と Zenn の RSS および DEV の公開 API に接続します。同一の URL は一件にまとめ、複数媒体で扱ったテーマにはスナップショットで共通の `topic` を指定できます。Cloudflare の production Deploy Hook を GitHub Actions の `CLOUDFLARE_WRITING_DEPLOY_HOOK` repository secret に登録すると、毎日 06:17 JST にサイトを再ビルドして新着を反映します。GitHub Actions の「Refresh latest writing」から手動実行もできます。外部接続を使わない場合は `WRITING_OFFLINE=1 npm run build` を実行します。

## URL と配信

- 英語トップページは `/`、日本語は `/ja/` です。
- プロジェクトは `/projects/<slug>/` と `/ja/projects/<slug>/` です。
- Cloudflare への配信対象は `dist/` です。セキュリティヘッダーと旧 OG 画像 URL のリダイレクトは `public/_headers` と `public/_redirects` で管理します。
