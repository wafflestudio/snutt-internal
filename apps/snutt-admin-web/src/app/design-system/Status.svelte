<script lang="ts">
  /** 상태 글자. 정상은 꾸미지 않고, 봐야 할 상태에만 색을 준다. */
  export let tone: 'default' | 'muted' | 'warning' | 'danger' = 'default';
</script>

<span class={tone}><slot /></span>

<style>
  span {
    white-space: nowrap;
  }

  .muted {
    color: var(--color-text-muted);
  }

  .warning {
    color: var(--color-warning-ink);
  }

  .danger {
    font-weight: var(--weight-semibold);
    color: var(--color-danger-ink);
  }
</style>
