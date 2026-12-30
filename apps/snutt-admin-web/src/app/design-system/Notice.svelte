<script lang="ts">
  /** 관련된 대상 바로 옆에 두는 안내. title 은 결과, 본문은 이유나 다음 할 일. */
  export let tone: 'success' | 'warning' | 'danger';
  export let title: string;
</script>

<div class="notice {tone}" role={tone === 'success' ? 'status' : 'alert'}>
  <p class="title">{title}</p>
  {#if $$slots.default}<div><slot /></div>{/if}
</div>

<style>
  .notice {
    padding: var(--space-3) var(--space-4);
    border-radius: var(--radius-card);
    font-size: var(--text-md);
    overflow-wrap: anywhere;
  }

  .title {
    font-weight: var(--weight-semibold);
  }

  .success {
    background: var(--color-success-bg);
  }

  .success .title {
    color: var(--color-success-ink);
  }

  .warning {
    background: var(--color-warning-bg);
  }

  .warning .title {
    color: var(--color-warning-ink);
  }

  .danger {
    background: var(--color-danger-bg);
  }

  .danger .title {
    color: var(--color-danger-ink);
  }
</style>
