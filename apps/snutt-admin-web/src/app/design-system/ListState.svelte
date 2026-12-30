<script lang="ts">
  import { errorMessage } from '../errorMessage';
  import Button from './Button.svelte';

  /** 표가 아닌 목록의 불러오는 중 / 실패 / 빈 결과. 셋 다 아니면 slot 을 보여준다. */
  export let loading = false;
  export let error: unknown = undefined;
  export let onRetry: (() => void) | undefined = undefined;
  export let empty = false;
  export let emptyText: string;
</script>

{#if loading}
  <p class="card state muted" role="status">불러오는 중</p>
{:else if error}
  <div class="card state" role="alert">
    <p>불러오지 못했습니다. {errorMessage(error) ?? ''}</p>
    {#if onRetry}<Button variant="third" type="button" on:click={onRetry}>다시 시도</Button>{/if}
  </div>
{:else if empty}
  <p class="card state muted">{emptyText}</p>
{:else}
  <slot />
{/if}

<style>
  .state {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-4);
    padding-block: var(--space-12);
    text-align: center;
  }
</style>
