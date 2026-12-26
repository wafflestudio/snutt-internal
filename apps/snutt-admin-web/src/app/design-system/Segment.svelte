<script lang="ts">
  /**
   * One cell of a FilterBar strip.
   * label: optional tracked label for static content (omit when the child is an Input / Select — they bring their own)
   * width: fixed CSS width (e.g. '190px'); grow: take remaining space
   */
  export let label: string | undefined = undefined;
  export let width: string | undefined = undefined;
  export let grow = false;
  let klass = '';
  export { klass as class };
</script>

<div class="seg {klass}" class:grow style:width style:flex-basis={width}>
  {#if label}<span class="seg-label">{label}</span>{/if}
  <div class="seg-body"><slot /></div>
</div>

<style>
  .seg {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 4px;
    min-height: var(--strip-h);
    padding: var(--space-2) var(--space-5);
    border-right: 1px dashed var(--color-line);
    min-width: 140px;
    transition: background-color var(--dur-fast) var(--ease-out);
  }

  .seg:last-child {
    border-right: 0;
  }

  .seg.grow {
    flex: 1 1 220px;
  }

  .seg:focus-within {
    background: var(--color-panel-2);
    box-shadow: inset 0 -2px 0 var(--color-brand);
  }

  .seg-label {
    font-size: var(--text-2xs);
    font-weight: var(--weight-semibold);
    letter-spacing: var(--tracking-label);
    text-transform: uppercase;
    color: var(--color-text-dim);
    line-height: var(--leading-tight);
  }

  .seg-body {
    font-size: var(--text-lg);
    font-weight: var(--weight-medium);
    color: var(--color-text-muted);
    min-width: 0;
  }
</style>
