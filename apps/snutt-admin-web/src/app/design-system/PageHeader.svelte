<script lang="ts">
  /**
   * Page title block. h1 (22px) + one-line description, actions slot on the right.
   * Slots: default (extra content under the description), actions
   */
  export let title: string;
  export let description: string | undefined = undefined;
</script>

<header class="page-header">
  <div class="text">
    <h1>{title}</h1>
    {#if description}<p class="desc">{description}</p>{/if}
    <slot />
  </div>
  {#if $$slots.actions}
    <div class="actions"><slot name="actions" /></div>
  {/if}
</header>

<style>
  .page-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: var(--space-6);
    flex-wrap: wrap;
  }

  .text {
    min-width: 0;
  }

  h1 {
    font-size: var(--text-2xl);
    font-weight: var(--weight-bold);
    letter-spacing: -0.02em;
    line-height: var(--leading-tight);
    color: var(--color-text);
  }

  .desc {
    margin-top: var(--space-1);
    font-size: var(--text-sm);
    color: var(--color-text-muted);
    max-width: 72ch;
  }

  .actions {
    display: flex;
    align-items: center;
    gap: var(--space-2);
  }
</style>
