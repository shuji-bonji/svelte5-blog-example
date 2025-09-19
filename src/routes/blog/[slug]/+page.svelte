<script lang="ts">
  import type { PageData } from './$types';
  import { marked } from 'marked';
  import { resolve } from '$app/paths';
  
  let { data }: { data: PageData } = $props();
  
  function formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
  
  let htmlContent = $derived(marked(data.article.content));
</script>

<svelte:head>
  <title>{data.article.title} - My Blog</title>
  <meta name="description" content={data.article.description}>
  <meta property="og:title" content={data.article.title}>
  <meta property="og:description" content={data.article.description}>
</svelte:head>

<article class="article">
  <header>
    <h1>{data.article.title}</h1>
    <div class="meta">
      <time datetime={data.article.date}>{formatDate(data.article.date)}</time>
      <span>by {data.article.author}</span>
      <span>{data.article.readTime}分で読める</span>
    </div>
    <div class="tags">
      {#each data.article.tags as tag}
        <a href="{resolve('/blog')}?tag={tag}" class="tag">{tag}</a>
      {/each}
    </div>
  </header>
  
  {#if data.article.coverImage}
    <img 
      src={data.article.coverImage} 
      alt={data.article.title}
      class="cover-image"
    />
  {/if}
  
  <div class="content">
    {@html htmlContent}
  </div>
  
  <footer>
    <a href={resolve('/blog')} class="back-link">← ブログ一覧に戻る</a>
  </footer>
</article>

<style>
  .article {
    max-width: 800px;
    margin: 0 auto;
  }
  
  header {
    margin-bottom: 2rem;
  }
  
  h1 {
    margin: 0 0 1rem;
    font-size: 2.5rem;
    line-height: 1.2;
  }
  
  .meta {
    display: flex;
    gap: 1rem;
    color: var(--color-text-muted);
    margin-bottom: 1rem;
    flex-wrap: wrap;
    font-size: 0.9rem;
  }
  
  .tags {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
  }
  
  .tag {
    background: var(--color-primary-light);
    color: var(--color-primary);
    padding: 0.25rem 0.75rem;
    border-radius: 20px;
    text-decoration: none;
    font-size: 0.875rem;
  }
  
  .tag:hover {
    background: var(--color-primary);
    color: white;
  }
  
  .cover-image {
    width: 100%;
    border-radius: 8px;
    margin: 2rem 0;
  }
  
  .content {
    font-size: 1.125rem;
    line-height: 1.75;
  }
  
  .content :global(h1),
  .content :global(h2),
  .content :global(h3) {
    margin: 2rem 0 1rem;
  }
  
  .content :global(h1) {
    font-size: 2rem;
  }
  
  .content :global(h2) {
    font-size: 1.5rem;
    color: var(--color-primary);
  }
  
  .content :global(h3) {
    font-size: 1.25rem;
  }
  
  .content :global(pre) {
    background: var(--color-bg-secondary);
    padding: 1rem;
    border-radius: 4px;
    overflow-x: auto;
  }
  
  .content :global(blockquote) {
    border-left: 4px solid var(--color-primary);
    margin-left: 0;
    padding-left: 1rem;
    color: var(--color-text-secondary);
  }
  
  .content :global(ul),
  .content :global(ol) {
    margin: 1rem 0;
    padding-left: 2rem;
  }
  
  .content :global(li) {
    margin: 0.5rem 0;
  }
  
  footer {
    margin-top: 4rem;
    padding-top: 2rem;
    border-top: 1px solid var(--color-border);
  }
  
  .back-link {
    color: var(--color-primary);
    text-decoration: none;
    font-weight: 500;
  }
  
  .back-link:hover {
    text-decoration: underline;
  }
  
  @media (max-width: 768px) {
    h1 {
      font-size: 1.75rem;
    }
    
    .content {
      font-size: 1rem;
    }
  }
</style>