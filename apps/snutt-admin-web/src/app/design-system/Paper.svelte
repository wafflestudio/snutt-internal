<script lang="ts">
  /**
   * Plain bordered panel. Never nest Papers.
   * padding: none | sm (16) | md (24, default)
   * tone: panel (default) | panel-2 | attention (amber-tinted, for held items)
   */
  export let padding: 'none' | 'sm' | 'md' = 'md';
  export let tone: 'panel' | 'panel-2' | 'attention' = 'panel';
  export let as: string = 'div';
  let klass = '';
  export { klass as class };
</script>

<svelte:element this={as} class="paper pad-{padding} tone-{tone} {klass}" {...$$restProps}><slot /></svelte:element>

<style>
  .paper {
    background: var(--color-panel);
    border: 1px solid var(--color-line);
    border-radius: var(--radius-lg);
  }

  .pad-none {
    padding: 0;
  }

  .pad-sm {
    padding: var(--space-4);
  }

  .pad-md {
    padding: var(--space-6);
  }

  .tone-panel-2 {
    background: var(--color-panel-2);
  }

  .tone-attention {
    background: var(--color-attention-bg);
    border-color: var(--color-attention);
  }
</style>
