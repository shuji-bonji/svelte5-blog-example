<script lang="ts">
  import type { PageData } from './$types';
  import ArticleCard from '$lib/components/ArticleCard.svelte';
  
  let { data }: { data: PageData } = $props();
</script>

<svelte:head>
  <title>ブログ記事一覧 - My Blog</title>
  <meta name="description" content="技術記事やチュートリアルなど、様々なトピックの記事を掲載">
</svelte:head>

<div class="blog-list">
  <h1>ブログ記事</h1>
  
  {#if data.tag}
    <p class="filter-info">タグ「{data.tag}」の記事</p>
  {/if}
  
  <div class="articles">
    {#each data.articles as article}
      <ArticleCard {article} />
    {/each}
  </div>
  
  {#if data.articles.length === 0}
    <p class="no-articles">記事が見つかりませんでした。</p>
  {/if}
</div>

<style>
  .blog-list h1 {
    margin-bottom: 2rem;
  }
  
  .filter-info {
    background: var(--color-primary-light);
    color: var(--color-primary);
    padding: 0.5rem 1rem;
    border-radius: 4px;
    margin-bottom: 2rem;
    display: inline-block;
  }
  
  .articles {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }
  
  .no-articles {
    text-align: center;
    color: var(--color-text-secondary);
    padding: 4rem 0;
  }
</style>