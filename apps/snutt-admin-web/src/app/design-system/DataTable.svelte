<script lang="ts">
  import { errorMessage } from '../errorMessage';
  import Button from './Button.svelte';

  /**
   * 표. 모양은 app.css 의 .table 에 있다.
   * slot: head(<th>), 기본(<tr>)
   * 불러오는 중 / 실패 / 빈 결과는 표 안의 한 줄로 보여준다.
   */
  export let caption: string;
  export let columns: number;
  export let loading = false;
  export let error: unknown = undefined;
  export let onRetry: (() => void) | undefined = undefined;
  export let empty = false;
  export let emptyText = '결과가 없습니다.';
</script>

<div class="table">
  <table aria-busy={loading || undefined}>
    <caption class="visually-hidden">{caption}</caption>
    <thead><tr><slot name="head" /></tr></thead>
    <tbody>
      {#if loading}
        <tr><td colspan={columns} class="muted">불러오는 중</td></tr>
      {:else if error}
        <tr>
          <td colspan={columns}>
            <div class="error" role="alert">
              <span>불러오지 못했습니다. {errorMessage(error) ?? ''}</span>
              {#if onRetry}<Button variant="ghost" type="button" on:click={onRetry}>다시 시도</Button>{/if}
            </div>
          </td>
        </tr>
      {:else if empty}
        <tr><td colspan={columns} class="muted">{emptyText}</td></tr>
      {:else}
        <slot />
      {/if}
    </tbody>
  </table>
</div>

<style>
  .error {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-1) var(--space-4);
    color: var(--color-danger-ink);
  }
</style>
