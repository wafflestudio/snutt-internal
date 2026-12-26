<script lang="ts">
  import Icon from './Icon.svelte';

  /**
   * Inline message block (no toasts). Put it next to the thing it is about.
   * tone: info | success | warning (amber) | danger
   * title: optional bold first line. Default slot: body. Slot "actions": trailing buttons.
   */
  export let tone: 'info' | 'success' | 'warning' | 'danger' = 'info';
  export let title: string | undefined = undefined;
  let klass = '';
  export { klass as class };

  const ICON = { info: 'info', success: 'check', warning: 'alert', danger: 'danger' } as const;
  $: role = tone === 'danger' || tone === 'warning' ? 'alert' : 'status';
</script>

<div class="notice tone-{tone} {klass}" {role}>
  <span class="icon"><Icon name={ICON[tone]} size={18} /></span>
  <div class="body">
    {#if title}<p class="title">{title}</p>{/if}
    {#if $$slots.default}<div class="text"><slot /></div>{/if}
  </div>
  {#if $$slots.actions}<div class="actions"><slot name="actions" /></div>{/if}
</div>

<style>
  .notice {
    display: flex;
    align-items: flex-start;
    gap: var(--space-3);
    padding: var(--space-3) var(--space-4);
    border: 1px solid var(--color-line);
    border-radius: var(--radius-md);
    background: var(--color-panel);
    font-size: var(--text-sm);
    line-height: var(--leading-normal);
  }

  .icon {
    display: flex;
    padding-top: 1px;
  }

  .body {
    flex: 1;
    min-width: 0;
  }

  .title {
    font-weight: var(--weight-semibold);
    color: var(--color-text);
  }

  .text {
    color: var(--color-text-muted);
  }

  .actions {
    display: flex;
    gap: var(--space-2);
    align-self: center;
  }

  .tone-info {
    background: var(--color-info-bg);
    border-color: color-mix(in srgb, var(--color-info) 40%, transparent);
  }

  .tone-info .icon {
    color: var(--color-info-ink);
  }

  .tone-success {
    background: var(--color-success-bg);
    border-color: color-mix(in srgb, var(--color-success) 40%, transparent);
  }

  .tone-success .icon {
    color: var(--color-success-ink);
  }

  .tone-warning {
    background: var(--color-attention-bg);
    border-color: var(--color-attention);
  }

  .tone-warning .icon,
  .tone-warning .title {
    color: var(--color-attention-ink);
  }

  .tone-danger {
    background: var(--color-danger-bg);
    border-color: color-mix(in srgb, var(--color-danger) 55%, transparent);
  }

  .tone-danger .icon,
  .tone-danger .title {
    color: var(--color-danger-ink);
  }
</style>
