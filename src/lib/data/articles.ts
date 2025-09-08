import type { Article, ArticleMeta } from '$lib/types/blog';

const articles: Article[] = [
  {
    slug: 'getting-started-with-sveltekit',
    title: 'SvelteKitで始めるWebアプリ開発',
    description: 'SvelteKitの基本的な使い方と、最初のアプリケーションの作り方を解説します。',
    content: `# SvelteKitで始めるWebアプリ開発

SvelteKitは、Svelteフレームワークをベースにしたフルスタックのウェブアプリケーションフレームワークです。

## 特徴

- **高速**: コンパイル時に最適化されたコードを生成
- **TypeScript対応**: 型安全な開発が可能
- **ファイルベースルーティング**: 直感的なルーティング

## はじめ方

まず、新しいSvelteKitプロジェクトを作成します：

\`\`\`bash
npm create svelte@latest my-app
cd my-app
npm install
npm run dev
\`\`\`

これで開発サーバーが起動します。

## ルーティング

SvelteKitでは、\`src/routes\`ディレクトリの構造がそのままURLの構造になります。

- \`src/routes/+page.svelte\` → \`/\`
- \`src/routes/about/+page.svelte\` → \`/about\`
- \`src/routes/blog/[slug]/+page.svelte\` → \`/blog/:slug\`

## まとめ

SvelteKitは、モダンなWebアプリケーション開発に必要なすべての機能を提供する優れたフレームワークです。`,
    date: '2024-01-15',
    author: '山田太郎',
    tags: ['SvelteKit', 'TypeScript', '入門'],
    readTime: 5
  },
  {
    slug: 'svelte5-runes-deep-dive',
    title: 'Svelte 5 Runesシステム完全解説',
    description: '$state、$derived、$effectなど、Svelte 5の新しいリアクティビティシステムを詳しく解説。',
    content: `# Svelte 5 Runesシステム完全解説

Svelte 5で導入されたRunesシステムは、リアクティビティをより明示的で予測可能にします。

## $state - 状態管理

\`$state\`は、リアクティブな状態を作成するための基本的なRuneです。

\`\`\`typescript
let count = $state(0);
let user = $state({ name: '太郎', age: 25 });
\`\`\`

## $derived - 派生値

\`$derived\`は、他の値から自動的に計算される値を作成します。

\`\`\`typescript
let count = $state(0);
let doubled = $derived(count * 2);
let quadrupled = $derived(doubled * 2);
\`\`\`

## $effect - 副作用

\`$effect\`は、リアクティブな値が変更されたときに副作用を実行します。

\`\`\`typescript
$effect(() => {
  console.log(\`Count is now: \${count}\`);
  
  // クリーンアップ関数
  return () => {
    console.log('Cleaning up');
  };
});
\`\`\`

## ベストプラクティス

1. **明示的な依存関係**: Runesは自動的に依存関係を追跡
2. **型安全**: TypeScriptとの完全な統合
3. **パフォーマンス**: 必要な時だけ再計算

Runesシステムにより、Svelteアプリケーションの開発がより予測可能で保守しやすくなりました。`,
    date: '2024-01-10',
    author: '鈴木花子',
    tags: ['Svelte 5', 'Runes', 'リアクティビティ'],
    readTime: 8
  },
  {
    slug: 'typescript-best-practices',
    title: 'TypeScriptベストプラクティス2024',
    description: 'Svelte/SvelteKitプロジェクトでのTypeScript活用法とベストプラクティス。',
    content: `# TypeScriptベストプラクティス2024

TypeScriptを使用することで、バグを減らし、開発効率を向上させることができます。

## 型定義の基本

### インターフェースの活用

\`\`\`typescript
interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

interface Article {
  id: string;
  title: string;
  content: string;
  author: User;
  tags: string[];
}
\`\`\`

## Svelteコンポーネントでの型定義

### Props の型定義

\`\`\`typescript
// Component.svelte
<script lang="ts">
  interface Props {
    title: string;
    count?: number;
    onUpdate?: (value: number) => void;
  }
  
  let { title, count = 0, onUpdate }: Props = $props();
</script>
\`\`\`

## ジェネリクスの活用

\`\`\`typescript
function createStore<T>(initial: T) {
  let value = $state(initial);
  
  return {
    get value() { return value; },
    set(newValue: T) { value = newValue; },
    update(fn: (current: T) => T) { value = fn(value); }
  };
}
\`\`\`

## エラーハンドリング

\`\`\`typescript
type Result<T, E = Error> = 
  | { success: true; data: T }
  | { success: false; error: E };

async function fetchData<T>(url: string): Promise<Result<T>> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(\`HTTP error! status: \${response.status}\`);
    }
    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error as Error };
  }
}
\`\`\`

## まとめ

TypeScriptを適切に使用することで、大規模なアプリケーションでも保守性の高いコードを書くことができます。`,
    date: '2024-01-05',
    author: '佐藤次郎',
    tags: ['TypeScript', 'ベストプラクティス'],
    readTime: 10
  }
];

export function getArticles(): ArticleMeta[] {
  return articles
    .map(({ content, ...meta }) => meta)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getArticle(slug: string): Article | undefined {
  return articles.find(article => article.slug === slug);
}

export function getArticlesByTag(tag: string): ArticleMeta[] {
  return getArticles().filter(article => article.tags.includes(tag));
}

export function getAllTags(): string[] {
  const tags = new Set<string>();
  articles.forEach(article => {
    article.tags.forEach(tag => tags.add(tag));
  });
  return Array.from(tags).sort();
}