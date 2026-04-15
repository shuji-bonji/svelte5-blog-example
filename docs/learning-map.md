# 学習マップ（記事 ⇔ ファイル対応表）

本リポジトリと [TypeScriptで学ぶ Svelte 5/SvelteKit 学習ガイド](https://shuji-bonji.github.io/Svelte-and-SvelteKit-with-TypeScript/) の対応表です。
学習サイトの記事を読みながらコードを追うための「目次」として使ってください。

> **解説は学習サイト側に集約**しています。本リポジトリ内のコードはコメント最小限で、実装そのものを読むことに集中できるようにしています。

## 対象記事

[examples/blog-system — ブログシステム（基礎）](https://shuji-bonji.github.io/Svelte-and-SvelteKit-with-TypeScript/examples/blog-system/)

## 章別対応表

学習サイト記事の章立てと、本リポジトリのファイルの対応です。

| # | 学習サイトの章 | リポジトリのファイル | 主な学習ポイント |
|---|---------------|-------------------|---------------|
| 1 | プロジェクト構成 | `src/` 全体 | SvelteKit 標準ディレクトリレイアウト |
| 2 | 型定義 | [`src/lib/types/blog.ts`](../src/lib/types/blog.ts) | `Article` / `ArticleMeta` の TypeScript インターフェース |
| 3 | データ層 | [`src/lib/data/articles.ts`](../src/lib/data/articles.ts) | モックデータ、純関数での取得 API（`getArticles` / `getArticle` / `getArticlesByTag` / `getAllTags`） |
| 4 | ナビゲーションコンポーネント | [`src/lib/components/Navigation.svelte`](../src/lib/components/Navigation.svelte) | `$app/state` の `page`、`$app/paths` の `resolve`、`$derived` |
| 5 | 記事カードコンポーネント | [`src/lib/components/ArticleCard.svelte`](../src/lib/components/ArticleCard.svelte) | `$props()`、`$derived`、TypeScript 型付き props |
| 6 | ルートレイアウト | [`src/routes/+layout.svelte`](../src/routes/+layout.svelte) | `Snippet` 型、`{@render children?.()}`、グローバル CSS |
| 7 | ホームページ | [`src/routes/+page.svelte`](../src/routes/+page.svelte) | `$derived` でのリスト絞り込み |
| 8 | 記事一覧ページ | [`src/routes/blog/+page.svelte`](../src/routes/blog/+page.svelte)<br>[`src/routes/blog/+page.ts`](../src/routes/blog/+page.ts) | `PageProps` 型、`PageLoad`、Load 関数の基本 |
| 9 | 個別記事ページ | [`src/routes/blog/[slug]/+page.svelte`](../src/routes/blog/[slug]/+page.svelte)<br>[`src/routes/blog/[slug]/+page.ts`](../src/routes/blog/[slug]/+page.ts) | 動的ルート `[slug]`、`params`、`error()`、`marked` による Markdown レンダリング |
| 10 | エラーページ | [`src/routes/+error.svelte`](../src/routes/+error.svelte) | `page.status`、`page.error`、カスタムエラーページ |

## 記事では扱わないファイル

記事の本筋には出てきませんが、完動サンプルとして含まれているファイルです。

| ファイル | 役割 | 備考 |
|---------|------|-----|
| [`src/routes/+layout.ts`](../src/routes/+layout.ts) | レイアウト Load | `prerender = true`、`trailingSlash = 'always'` で SSG を有効化 |
| [`src/routes/about/+page.svelte`](../src/routes/about/+page.svelte) | About ページ | 静的ページの最小例 |
| [`src/lib/components/Footer.svelte`](../src/lib/components/Footer.svelte) | フッター | レイアウトに組み込まれる共通コンポーネント |
| `src/app.html` | HTML テンプレート | SvelteKit のベース HTML |
| `src/app.css` | グローバルスタイル | ライト／ダークモード対応の CSS 変数 |

## 学習サイトの関連章

記事単体で完結しない概念は、学習サイト側の下記セクションに詳細解説があります。

| 概念 | 学習サイトの章 |
|------|-------------|
| ルーティングの基礎 | [SvelteKit / ルーティング / 基本](https://shuji-bonji.github.io/Svelte-and-SvelteKit-with-TypeScript/sveltekit/routing/basic/) |
| 動的ルート | [SvelteKit / ルーティング / 動的](https://shuji-bonji.github.io/Svelte-and-SvelteKit-with-TypeScript/sveltekit/routing/dynamic/) |
| Load 関数 | [SvelteKit / データ取得 / Load 関数](https://shuji-bonji.github.io/Svelte-and-SvelteKit-with-TypeScript/sveltekit/data-loading/basic/) |
| レイアウト | [SvelteKit / ルーティング / 基本 — レイアウト](https://shuji-bonji.github.io/Svelte-and-SvelteKit-with-TypeScript/sveltekit/routing/basic/#レイアウト) |
| Runes（`$state` / `$derived` / `$props`） | [Svelte / Runes](https://shuji-bonji.github.io/Svelte-and-SvelteKit-with-TypeScript/svelte/runes/) |
| `$app/state`（`page`） | [SvelteKit / 基礎 / $app モジュール](https://shuji-bonji.github.io/Svelte-and-SvelteKit-with-TypeScript/sveltekit/basics/app-modules/) |
| レンダリング戦略（SSG） | [SvelteKit / 基礎 / レンダリング戦略](https://shuji-bonji.github.io/Svelte-and-SvelteKit-with-TypeScript/sveltekit/basics/rendering-strategies/) |

## 次のステップ（発展サンプル）

本サンプルを読み終えたら、以下の発展サンプルへ進んでください。

| サンプル | 追加で学べること |
|---------|---------------|
| [svelte5-blog-markdown](https://github.com/shuji-bonji/svelte5-blog-markdown) | Markdown ファイルからの記事読み込み（Vite glob import）、MiniSearch による全文検索、タグクラウド、front-matter、Prism.js シンタックスハイライト |
| [svelte5-todo-example](https://github.com/shuji-bonji/svelte5-todo-example) | `.svelte.ts` を使った状態管理、クラスベースストア |
| [svelte5-auth-basic](https://github.com/shuji-bonji/svelte5-auth-basic) | Cookie/Session 認証、フォームアクション、hooks |
| [svelte5-auth-jwt](https://github.com/shuji-bonji/svelte5-auth-jwt) | JWT 認証、トークン管理 |
