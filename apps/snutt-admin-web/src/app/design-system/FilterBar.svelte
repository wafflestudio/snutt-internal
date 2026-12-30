<script lang="ts">
  import { createEventDispatcher } from 'svelte';

  import Button from './Button.svelte';

  /** 조회 조건 폼. 입력과 조회 버튼을 한 줄에 둔다. 바꿀 수 없는 조건은 칸이 아니라 hint 로 적는다. */
  export let label: string;
  export let submitLabel = '조회';
  export let submitVariant: 'primary' | 'third' = 'primary';
  export let loading = false;
  export let disabled = false;
  export let hint: string | undefined = undefined;

  const dispatch = createEventDispatcher<{ submit: SubmitEvent }>();
</script>

<form class="card" aria-label={label} on:submit|preventDefault={(e) => dispatch('submit', e)}>
  <div class="row">
    <slot />
    <Button type="submit" variant={submitVariant} {loading} {disabled}>{submitLabel}</Button>
  </div>
  {#if hint}<p class="hint">{hint}</p>{/if}
</form>

<style>
  form {
    margin-bottom: var(--space-6);
    --color-bg-input: var(--color-bg);
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    gap: var(--space-3);
  }

  .hint {
    margin-top: 10px;
    font-size: var(--text-sm);
    color: var(--color-text-muted);
  }
</style>
