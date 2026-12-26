<script lang="ts">
  import { errorMessage } from '../errorMessage';
  import Button from './Button.svelte';
  import Icon from './Icon.svelte';

  /**
   * Failed load. Name the problem and the recovery.
   * title ('불러오지 못했습니다'), description, error (unknown → message shown in mono), onRetry (shows 다시 시도 button),
   * retrying (button loading)
   */
  export let title = '불러오지 못했습니다';
  export let description: string | undefined = '네트워크나 서버 상태를 확인한 뒤 다시 시도하세요.';
  export let error: unknown = undefined;
  export let onRetry: (() => void) | undefined = undefined;
  export let retrying = false;
  let klass = '';
  export { klass as class };

  $: message = errorMessage(error);
</script>

<div class="error-state {klass}" role="alert">
  <span class="icon"><Icon name="alert" size={22} /></span>
  <p class="title">{title}</p>
  {#if description}<p class="desc">{description}</p>{/if}
  {#if message}<code class="detail">{message}</code>{/if}
  {#if onRetry}
    <div class="actions">
      <Button variant="third" size="sm" loading={retrying} on:click={onRetry}>다시 시도</Button>
    </div>
  {/if}
</div>

<style>
  .error-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: var(--space-2);
    padding: var(--space-12) var(--space-6);
  }

  .icon {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    margin-bottom: var(--space-1);
    border: 1px solid var(--color-attention);
    border-radius: var(--radius-md);
    color: var(--color-attention-ink);
    background: var(--color-attention-bg);
  }

  .title {
    font-size: var(--text-lg);
    font-weight: var(--weight-semibold);
    color: var(--color-text);
  }

  .desc {
    max-width: 52ch;
    font-size: var(--text-sm);
    color: var(--color-text-muted);
  }

  .detail {
    max-width: 60ch;
    padding: var(--space-1) var(--space-2);
    border-radius: var(--radius-sm);
    background: var(--color-panel-2);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--color-text-muted);
    word-break: break-word;
  }

  .actions {
    margin-top: var(--space-3);
  }
</style>
