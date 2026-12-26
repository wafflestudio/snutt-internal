<script lang="ts">
  /**
   * variant: primary (orange, main action) | third / secondary (outline ghost) | ghost (borderless)
   *          | danger (outline, fills on hover — row-level delete) | danger-solid (filled — final destructive confirm)
   * size: sm | md | lg
   * loading: shows a spinner, sets aria-busy, blocks clicks
   * block: full width
   * Any other attribute (type, disabled, title, form, …) is forwarded to <button>.
   */
  export let variant: 'primary' | 'third' | 'secondary' | 'danger' | 'danger-solid' | 'ghost' = 'primary';
  export let size: 'sm' | 'md' | 'lg' = 'md';
  export let loading = false;
  export let block = false;
  export let disabled = false;
  let klass = '';
  export { klass as class };

  $: tone = variant === 'secondary' ? 'third' : variant;
</script>

<button
  {...$$restProps}
  class="btn {tone} size-{size} {klass}"
  class:block
  class:loading
  disabled={disabled || loading}
  aria-busy={loading || undefined}
  on:click
>
  {#if loading}<span class="spinner" aria-hidden="true" />{/if}
  <span class="content"><slot /></span>
</button>

<style>
  .btn {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-2);
    height: var(--control-h);
    padding: 0 var(--space-4);
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    font-family: var(--font-sans);
    font-size: var(--text-md);
    font-weight: var(--weight-semibold);
    letter-spacing: -0.005em;
    line-height: 1;
    white-space: nowrap;
    cursor: pointer;
    user-select: none;
    transition:
      background-color var(--dur-fast) var(--ease-out),
      border-color var(--dur-fast) var(--ease-out),
      color var(--dur-fast) var(--ease-out),
      transform var(--dur-fast) var(--ease-out);
  }

  .btn:focus-visible {
    outline: var(--focus-ring-width) solid var(--color-focus);
    outline-offset: var(--focus-ring-offset);
  }

  .btn:not(:disabled):active {
    transform: translateY(1px);
  }

  .size-sm {
    height: var(--control-h-sm);
    padding: 0 var(--space-3);
    font-size: var(--text-sm);
  }

  .size-lg {
    height: var(--control-h-lg);
    padding: 0 var(--space-6);
    font-size: var(--text-lg);
  }

  .block {
    display: flex;
    width: 100%;
  }

  /* primary */
  .primary {
    background: var(--color-brand);
    color: var(--color-brand-contrast);
  }

  .primary:not(:disabled):hover {
    background: var(--color-brand-hover);
  }

  .primary:not(:disabled):active {
    background: var(--color-brand-active);
  }

  /* third: outline ghost */
  .third {
    background: transparent;
    border-color: var(--color-line);
    color: var(--color-text-muted);
  }

  .third:not(:disabled):hover {
    border-color: var(--color-line-strong);
    color: var(--color-text);
    background: var(--color-panel-hover);
  }

  /* ghost: borderless */
  .ghost {
    background: transparent;
    color: var(--color-text-muted);
  }

  .ghost:not(:disabled):hover {
    color: var(--color-text);
    background: var(--color-panel-hover);
  }

  /* danger */
  .danger {
    background: transparent;
    border-color: var(--color-danger);
    color: var(--color-danger-ink);
  }

  .danger:not(:disabled):hover {
    background: var(--color-danger);
    color: var(--color-danger-contrast);
  }

  .danger-solid {
    background: var(--color-danger);
    color: var(--color-danger-contrast);
  }

  .danger-solid:not(:disabled):hover {
    background: var(--color-danger-hover);
  }

  .btn:disabled {
    cursor: not-allowed;
    background: var(--color-panel-2);
    border-color: var(--color-line-2);
    color: var(--color-text-dim);
  }

  .btn.loading:disabled {
    cursor: progress;
  }

  .primary.loading:disabled {
    background: var(--color-brand);
    color: var(--color-brand-contrast);
    opacity: 0.75;
  }

  .spinner {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 2px solid currentColor;
    border-right-color: transparent;
    animation: spin 0.7s linear infinite;
    flex: none;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .spinner {
      animation: none;
      border-right-color: currentColor;
      opacity: 0.6;
    }
  }
</style>
