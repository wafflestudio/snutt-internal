<script lang="ts">
  /**
   * Small inline tag (env, type, count). Outline by default.
   * tone: neutral | brand | attention | danger | success | info
   * mono: render in JetBrains Mono (IDs, versions)
   */
  export let tone: 'neutral' | 'brand' | 'attention' | 'danger' | 'success' | 'info' = 'neutral';
  export let mono = false;
  let klass = '';
  export { klass as class };
</script>

<span class="badge tone-{tone} {klass}" class:mono {...$$restProps}><slot /></span>

<style>
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    height: 20px;
    padding: 0 7px;
    border: 1px solid var(--color-line);
    border-radius: var(--radius-sm);
    font-size: var(--text-2xs);
    font-weight: var(--weight-semibold);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--color-text-muted);
    white-space: nowrap;
    line-height: 1;
  }

  .mono {
    font-family: var(--font-mono);
    letter-spacing: 0;
    text-transform: none;
    font-size: var(--text-xs);
  }

  .tone-brand {
    border-color: var(--color-brand);
    color: var(--color-brand-ink);
  }

  .tone-attention {
    border-color: var(--color-attention);
    color: var(--color-attention-ink);
  }

  .tone-danger {
    border-color: var(--color-danger);
    color: var(--color-danger-ink);
  }

  .tone-success {
    border-color: var(--color-success);
    color: var(--color-success-ink);
  }

  .tone-info {
    border-color: var(--color-info);
    color: var(--color-info-ink);
  }
</style>
