<script lang="ts">
  import EmptyState from './EmptyState.svelte';
  import ErrorState from './ErrorState.svelte';
  import SkeletonRows from './SkeletonRows.svelte';

  /**
   * Gate-board table container. Uses the global .board / .board-table styles from app.css.
   * Slots: head (<th> cells, rendered inside <thead><tr>), default (<tr> rows), empty (custom empty block)
   * Props:
   *   caption        accessible table name (visually hidden)
   *   columns        number of columns (for skeleton / empty colspan)
   *   loading        show skeleton rows instead of body
   *   error          show ErrorState (pass the query error); onRetry for its button
   *   empty          true → show EmptyState with emptyTitle / emptyDescription (or the "empty" slot)
   *   maxHeight      CSS max-height for an internally scrolling board (sticky header)
   */
  export let caption: string | undefined = undefined;
  export let columns = 4;
  export let loading = false;
  export let error: unknown = undefined;
  export let onRetry: (() => void) | undefined = undefined;
  export let empty = false;
  export let emptyTitle = '결과가 없습니다';
  export let emptyDescription: string | undefined = undefined;
  export let maxHeight: string | undefined = undefined;
  let klass = '';
  export { klass as class };
</script>

<div class="board {klass}" style:max-height={maxHeight}>
  <table class="board-table" aria-busy={loading || undefined}>
    {#if caption}<caption class="visually-hidden">{caption}</caption>{/if}
    {#if $$slots.head}
      <thead><tr><slot name="head" /></tr></thead>
    {/if}
    <tbody>
      {#if loading}
        <SkeletonRows table rows={5} {columns} />
      {:else if error}
        <tr>
          <td colspan={columns} class="state-cell"><ErrorState {error} {onRetry} /></td>
        </tr>
      {:else if empty}
        <tr>
          <td colspan={columns} class="state-cell">
            {#if $$slots.empty}<slot name="empty" />{:else}<EmptyState
                title={emptyTitle}
                description={emptyDescription}
              />{/if}
          </td>
        </tr>
      {:else}
        <slot />
      {/if}
    </tbody>
  </table>
</div>

<style>
  .state-cell {
    height: auto;
    padding: 0;
  }
</style>
