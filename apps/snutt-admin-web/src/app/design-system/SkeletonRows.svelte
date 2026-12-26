<script lang="ts">
  /**
   * Loading placeholder rows shaped like the board.
   * rows (5), columns (4). table=true renders <tr>s for use inside <tbody> of a .board-table;
   * otherwise a standalone block.
   */
  export let rows = 5;
  export let columns = 4;
  export let table = false;

  const widths = ['62%', '78%', '48%', '70%', '55%', '84%'];
  const w = (r: number, c: number) => widths[(r * 3 + c) % widths.length];
  const range = (n: number) => Array.from({ length: n }, (_, i) => i);
</script>

{#if table}
  {#each range(rows) as r}
    <tr class="sk-row" aria-hidden="true">
      {#each range(columns) as c}
        <td><span class="bar" style:width={w(r, c)} /></td>
      {/each}
    </tr>
  {/each}
{:else}
  <div class="sk" role="status" aria-label="불러오는 중">
    {#each range(rows) as r}
      <div class="sk-line" style:grid-template-columns="repeat({columns}, 1fr)">
        {#each range(columns) as c}
          <span class="bar" style:width={w(r, c)} />
        {/each}
      </div>
    {/each}
  </div>
{/if}

<style>
  .sk {
    display: flex;
    flex-direction: column;
  }

  .sk-line {
    display: grid;
    gap: var(--space-4);
    align-items: center;
    height: 56px;
    padding: 0 var(--space-4);
    border-bottom: 1px solid var(--color-line-2);
  }

  .sk-line:last-child {
    border-bottom: 0;
  }

  .bar {
    display: block;
    height: 12px;
    border-radius: var(--radius-sm);
    background: var(--color-panel-2);
    animation: pulse 1.4s ease-in-out infinite;
  }

  @keyframes pulse {
    50% {
      opacity: 0.45;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .bar {
      animation: none;
    }
  }
</style>
