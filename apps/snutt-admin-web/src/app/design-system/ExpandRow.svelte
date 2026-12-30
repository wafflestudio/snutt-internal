<script lang="ts">
  import Icon from './Icon.svelte';

  /**
   * 한 줄로 보이다가 누르면 펼쳐지는 목록 항목. <ul class="rows"> 안에 둔다.
   * slot: summary(columns 에 맞춘 칸들), 기본(펼친 내용)
   * summary 안의 .brief 는 펼치면 숨는 요약 칸이다. 좁은 화면에서는 나오지 않는다.
   */
  export let columns: string;
  export let open = false;
</script>

<li>
  <details {open}>
    <summary style:--columns={columns}>
      <slot name="summary" />
      <Icon name="chevron" size={12} />
    </summary>
    <div class="detail"><slot /></div>
  </details>
</li>

<style>
  summary {
    display: grid;
    grid-template-columns: var(--columns) 12px;
    gap: var(--space-5);
    align-items: center;
    padding: 11px var(--space-5);
    list-style: none;
    cursor: pointer;
  }

  summary::-webkit-details-marker {
    display: none;
  }

  summary:hover,
  details[open] {
    background: var(--color-bg-subtle);
  }

  summary:focus-visible {
    outline-offset: -2px;
  }

  summary :global(svg) {
    color: var(--color-text-muted);
    transform: rotate(90deg);
    transition: transform 0.15s;
  }

  details[open] summary :global(svg) {
    transform: rotate(-90deg);
  }

  summary :global(.brief) {
    overflow: hidden;
    font-size: var(--text-sm);
    color: var(--color-text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* 펼치면 아래에 전부 나온다 */
  details[open] summary :global(.brief) {
    visibility: hidden;
  }

  .detail {
    padding: var(--space-1) var(--space-5) var(--space-5);
  }

  @media (max-width: 760px) {
    summary {
      grid-template-columns: minmax(0, 1fr) 12px;
    }

    summary :global(.brief) {
      display: none;
    }
  }
</style>
