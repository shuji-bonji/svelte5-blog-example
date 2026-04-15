<script lang="ts">
  import type { PageProps } from './$types';
  import ArticleCard from '$lib/components/ArticleCard.svelte';

  let { data }: PageProps = $props();
</script>

<svelte:head>
  <title>ブログ記事一覧 - My Blog</title>
  <meta name="description" content="技術記事やチュートリアルなど、様々なトピックの記事を掲載">
</svelte:head>

<div class="blog-list">
  <h1>ブログ記事</h1>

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