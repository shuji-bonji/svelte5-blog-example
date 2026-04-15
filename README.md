# Svelte 5 Blog Example（基礎版）

Svelte 5 と SvelteKit の**骨格を最短で理解する**ためのブログシステム実装例です。
ルーティング・レイアウト・動的ルート・Load 関数・TypeScript 型定義にフォーカスし、外部依存を最小限に抑えています。

> 本リポジトリは [**TypeScriptで学ぶ Svelte 5/SvelteKit 学習ガイド**](https://shuji-bonji.github.io/Svelte-and-SvelteKit-with-TypeScript/) の教材サンプルです。
> コードの**解説は学習サイト側**に集約されています。本リポジトリは「動くコード」と「解説との対応表」を提供します。

- 📖 **学習サイト記事**: [ブログシステム（基礎）](https://shuji-bonji.github.io/Svelte-and-SvelteKit-with-TypeScript/examples/blog-system/)
- 🌐 **デモサイト**: [https://shuji-bonji.github.io/svelte5-blog-example/](https://shuji-bonji.github.io/svelte5-blog-example/)
- 🗺️ **対応表（記事 ⇔ ファイル）**: [docs/learning-map.md](./docs/learning-map.md)

## このサンプルの位置付け

Svelte 5/SvelteKit で**最初に読む**ことを想定した、意図的にミニマルな構成です。発展的な機能（Markdown 読み込み、全文検索、認証など）は**別サンプル**で扱います。

### 学べること

- ✅ SvelteKit のファイルベースルーティング
- ✅ 動的ルート `[slug]` による個別ページ生成
- ✅ Load 関数（`+page.ts`）での型付きデータ取得
- ✅ レイアウトシステムと `Snippet`（`{@render children?.()}`）
- ✅ Svelte 5 Runes（`$state`、`$derived`、`$props`）の基本
- ✅ `$app/state`・`$app/paths`（`resolve`）の使い方
- ✅ TypeScript による型安全な設計
- ✅ `adapter-static` による SSG デプロイ

### 学べないこと（＝他サンプルの担当範囲）

| 学びたいこと | 該当サンプル |
|-------------|------------|
| Markdown ファイルからの記事読み込み・全文検索・タグクラウド | [svelte5-blog-markdown](https://github.com/shuji-bonji/svelte5-blog-markdown) |
| 状態管理と `.svelte.ts` の活用 | [svelte5-todo-example](https://github.com/shuji-bonji/svelte5-todo-example) |
| Cookie/Session 認証 | [svelte5-auth-basic](https://github.com/shuji-bonji/svelte5-auth-basic) |
| JWT 認証 | [svelte5-auth-jwt](https://github.com/shuji-bonji/svelte5-auth-jwt) |

## 技術スタック

| 項目 | バージョン |
|------|-----------|
| Svelte | 5.38.x |
| SvelteKit | 2.37.x |
| TypeScript | 5.9.x |
| Vite | 7.1.x |
| Marked（Markdown 変換） | 16.x |
| adapter-static | 3.x |

## セットアップ

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev

# 型チェック
npm run check

# ビルド（SSG）
npm run build

# ビルド成果物のプレビュー
npm run preview
```

Node.js 20.x LTS 以上を推奨します。

## プロジェクト構成

```
src/
├── lib/
│   ├── components/
│   │   ├── Navigation.svelte   # ナビゲーションバー
│   │   ├── ArticleCard.svelte  # 記事カード
│   │   └── Footer.svelte       # フッター
│   ├── data/
│   │   └── articles.ts         # 記事データ（モック）
│   └── types/
│       └── blog.ts             # 型定義
├── routes/
│   ├── +layout.svelte          # 全体レイアウト
│   ├── +layout.ts              # レイアウト Load（prerender 設定）
│   ├── +page.svelte            # ホームページ
│   ├── +error.svelte           # エラーページ
│   ├── about/
│   │   └── +page.svelte        # About ページ
│   └── blog/
│       ├── +page.svelte        # 記事一覧
│       ├── +page.ts            # 記事一覧の Load
│       └── [slug]/
│           ├── +page.svelte    # 個別記事
│           └── +page.ts        # 個別記事の Load
└── app.html                    # HTML テンプレート
```

各ファイルが学習サイトのどの章に対応するかは [docs/learning-map.md](./docs/learning-map.md) を参照してください。

## 学習の進め方（推奨）

1. まず学習サイトの [ブログシステム（基礎）](https://shuji-bonji.github.io/Svelte-and-SvelteKit-with-TypeScript/examples/blog-system/) を読む
2. [docs/learning-map.md](./docs/learning-map.md) で記事の章と本リポジトリのファイルを突き合わせる
3. `npm run dev` で動かしながらコードを読む
4. 発展的な機能が欲しくなったら [svelte5-blog-markdown](https://github.com/shuji-bonji/svelte5-blog-markdown) へ

## デプロイ

`adapter-static` による静的サイト生成で、GitHub Pages に自動デプロイされます。main ブランチへの push でビルド・公開されます。

## 関連リンク

- [TypeScriptで学ぶ Svelte 5/SvelteKit 学習ガイド](https://shuji-bonji.github.io/Svelte-and-SvelteKit-with-TypeScript/)
- [Svelte 公式ドキュメント](https://svelte.dev/docs)
- [SvelteKit 公式ドキュメント](https://kit.svelte.dev/docs)

## ライセンス

MIT
