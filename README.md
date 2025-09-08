# Svelte 5 Blog Example

Svelte 5とSvelteKitで構築したブログシステムのサンプル実装です。

## デモサイト

[https://shuji-bonji.github.io/svelte5-blog-example](https://shuji-bonji.github.io/svelte5-blog-example)

## 特徴

- **Svelte 5 Runes**: 最新のリアクティビティシステムを活用
- **TypeScript**: 型安全な開発
- **ファイルベースルーティング**: 直感的なURL設計
- **静的サイト生成**: GitHub Pagesでホスティング可能
- **レスポンシブデザイン**: モバイル対応
- **ダークモード対応**: システム設定に応じて自動切り替え

## 技術スタック

- Svelte 5
- SvelteKit
- TypeScript
- Marked (Markdown処理)
- Vite

## 開発

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev

# ビルド
npm run build

# プレビュー
npm run preview
```

## プロジェクト構成

```
src/
├── lib/
│   ├── components/     # 再利用可能なコンポーネント
│   ├── data/          # 記事データ
│   └── types/         # TypeScript型定義
├── routes/
│   ├── +layout.svelte # 全体レイアウト
│   ├── +page.svelte   # ホームページ
│   ├── about/         # Aboutページ
│   └── blog/          # ブログセクション
│       ├── +page.svelte    # 記事一覧
│       └── [slug]/         # 個別記事
└── app.css            # グローバルスタイル
```

## デプロイ

GitHub Pagesへの自動デプロイが設定されています。mainブランチへのプッシュで自動的にビルド・デプロイされます。

## ライセンス

MIT