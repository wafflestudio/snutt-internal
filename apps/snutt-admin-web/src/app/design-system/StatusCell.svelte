<script lang="ts">
  /**
   * Gate-board status cell.
   * variant: ok (filled neutral) | hold (amber — needs attention / failed) | warn (dashed outline — degraded)
   *          | mute (outline — unknown / inactive) | struck (line-through — cancelled / deleted)
   * Slot: label text. Keep it 1–3 words.
   */
  export let variant: 'ok' | 'hold' | 'warn' | 'mute' | 'struck' = 'ok';
  export let compact = false;
  let klass = '';
  export { klass as class };
</script>

<span class="cell {variant} {klass}" class:compact {...$$restProps}><slot /></span>

<style>
  .cell {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 88px;
    padding: 5px var(--space-2);
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: var(--color-cell);
    color: var(--color-cell-text);
    font-size: var(--text-sm);
    font-weight: var(--weight-semibold);
    letter-spacing: 0.04em;
    line-height: 1.2;
    white-space: nowrap;
  }

  .compact {
    min-width: 0;
    padding: 2px 6px;
    font-size: var(--text-xs);
  }

  .hold {
    background: var(--color-attention);
    color: var(--color-attention-contrast);
  }

  .warn {
    background: transparent;
    border: 1px dashed var(--color-text-muted);
    color: var(--color-text);
  }

  .mute {
    background: transparent;
    border-color: var(--color-line);
    color: var(--color-text-dim);
  }

  .struck {
    background: transparent;
    color: var(--color-text-dim);
    text-decoration: line-through;
    text-decoration-thickness: 1.5px;
  }
</style>
