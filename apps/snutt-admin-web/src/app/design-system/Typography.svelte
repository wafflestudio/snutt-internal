<script lang="ts">
  /**
   * variant: title (22px h1 weight) | subtitle (16px section) | body (14px) | caption (12px) | label (tracked uppercase)
   *          | code (mono, pre-wrap)
   * tone: default | muted | dim | brand | attention | danger | success
   * as: element tag (default span)
   */
  export let variant: 'title' | 'subtitle' | 'body' | 'caption' | 'label' | 'code';
  export let tone: 'default' | 'muted' | 'dim' | 'brand' | 'attention' | 'danger' | 'success' = 'default';
  export let as: string = 'span';
  export let preventDrag: boolean = false;
  let klass = '';
  export { klass as class };
</script>

<svelte:element this={as} class="t {variant} tone-{tone} {klass}" class:preventDrag {...$$restProps}>
  <slot />
</svelte:element>

<style>
  .t {
    color: var(--color-text);
    margin: 0;
  }

  .title {
    font-size: var(--text-2xl);
    font-weight: var(--weight-bold);
    letter-spacing: -0.02em;
    line-height: var(--leading-tight);
  }

  .subtitle {
    font-size: var(--text-lg);
    font-weight: var(--weight-semibold);
    letter-spacing: var(--tracking-tight);
    line-height: var(--leading-tight);
  }

  .body {
    font-size: var(--text-md);
    line-height: var(--leading-normal);
  }

  .caption {
    font-size: var(--text-xs);
    line-height: var(--leading-tight);
  }

  .label {
    font-size: var(--text-2xs);
    font-weight: var(--weight-semibold);
    letter-spacing: var(--tracking-label);
    text-transform: uppercase;
    line-height: var(--leading-tight);
    color: var(--color-text-dim);
  }

  .code {
    font-family: var(--font-mono);
    font-size: var(--text-sm);
    font-variant-ligatures: none;
    white-space: pre-wrap;
    word-break: break-word;
  }

  .tone-muted {
    color: var(--color-text-muted);
  }

  .tone-dim {
    color: var(--color-text-dim);
  }

  .tone-brand {
    color: var(--color-brand-ink);
  }

  .tone-attention {
    color: var(--color-attention-ink);
  }

  .tone-danger {
    color: var(--color-danger-ink);
  }

  .tone-success {
    color: var(--color-success-ink);
  }

  .preventDrag {
    -webkit-user-select: none;
    user-select: none;
  }
</style>
