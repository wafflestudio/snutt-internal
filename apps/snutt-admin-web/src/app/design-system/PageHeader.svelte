<script lang="ts">
  /** description 은 제목만으로 알 수 없는 사실이 있을 때만 쓴다. */
  export let title: string;
  export let description: string | undefined = undefined;
</script>

<header>
  <div class="row">
    <h1>{title}</h1>
    <slot name="actions" />
  </div>
  {#if description}<p>{description}</p>{/if}
</header>

<style>
  header {
    margin-bottom: var(--space-5);
  }

  .row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-4);
    min-height: var(--control-h);
  }

  h1 {
    min-width: 0;
    font-size: var(--text-xl);
    font-weight: var(--weight-semibold);
    line-height: var(--leading-tight);
    overflow-wrap: anywhere;
  }

  p {
    font-size: var(--text-sm);
    color: var(--color-text-muted);
  }
</style>
