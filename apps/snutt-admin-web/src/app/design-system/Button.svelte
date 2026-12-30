<script lang="ts">
  /**
   * primary: 화면의 주 행동 | third: 취소 등 보조 행동 | danger-solid: 되돌릴 수 없는 실행
   * ghost / danger: 표의 행 안에서 쓰는 글자 버튼
   * loading: 요청 중 클릭을 막는다
   */
  export let variant: 'primary' | 'third' | 'danger' | 'danger-solid' | 'ghost' = 'primary';
  export let loading = false;
  export let disabled = false;
  let klass = '';
  export { klass as class };
</script>

<button
  {...$$restProps}
  class="btn {variant} {klass}"
  disabled={disabled || loading}
  aria-busy={loading || undefined}
  on:click
>
  <slot />
</button>

<style>
  .btn {
    height: var(--control-h);
    padding: 0 var(--space-4);
    border: 1px solid transparent;
    border-radius: var(--radius);
    background: none;
    font-size: var(--text-md);
    font-weight: var(--weight-medium);
    white-space: nowrap;
    cursor: pointer;
    transition: background-color 0.15s;
  }

  .primary {
    background: var(--color-brand);
    color: var(--color-brand-contrast);
  }

  .primary:hover {
    background: var(--color-brand-hover);
  }

  .third {
    background: var(--color-bg-hover);
  }

  .third:hover {
    background: var(--color-line-strong);
  }

  .danger-solid {
    background: var(--color-danger);
    color: var(--color-danger-contrast);
  }

  .danger-solid:hover {
    background: var(--color-danger-hover);
  }

  /* 글자 버튼: 누르는 영역은 24px 이상으로 두고 여백만큼 당겨 글자 줄을 맞춘다 */
  .ghost,
  .danger {
    height: auto;
    margin: -3px -6px;
    padding: 2px 5px;
    font-size: var(--text-sm);
  }

  .danger {
    color: var(--color-danger-ink);
  }

  .ghost:hover,
  .danger:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .btn:disabled {
    cursor: not-allowed;
    text-decoration: none;
    color: var(--color-text-muted);
  }

  .primary:disabled,
  .third:disabled,
  .danger-solid:disabled {
    background: var(--color-bg-hover);
    border-color: transparent;
  }

  .btn[aria-busy]:disabled {
    cursor: progress;
  }
</style>
