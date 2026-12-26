<script lang="ts">
  import { uid } from './field';

  /** checked (bind), label, required, hint, disabled. Other attributes go to <input type="checkbox">. */
  export let checked: boolean;
  export let required = false;
  export let label: string;
  export let hint: string | undefined = undefined;
  export let disabled = false;
  export let id: string = uid('checkbox');
  let klass = '';
  export { klass as class };

  // `type` is accepted for backward compatibility but always "checkbox"
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { type: _type, ...rest } = $$restProps;
</script>

<div class="check {klass}" class:disabled>
  <input {id} type="checkbox" bind:checked {disabled} {...rest} on:change />
  <label for={id}>
    <span class="text"
      >{label}{#if required}<span class="req" aria-hidden="true">*</span>{/if}</span
    >
    {#if hint}<span class="hint">{hint}</span>{/if}
  </label>
</div>

<style>
  .check {
    display: inline-flex;
    align-items: flex-start;
    gap: var(--space-2);
  }

  input {
    flex: none;
    width: 16px;
    height: 16px;
    margin: 2px 0 0;
    accent-color: var(--color-brand);
    cursor: pointer;
  }

  input:focus-visible {
    outline: var(--focus-ring-width) solid var(--color-focus);
    outline-offset: var(--focus-ring-offset);
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 2px;
    cursor: pointer;
    font-size: var(--text-md);
    line-height: 1.4;
    color: var(--color-text);
  }

  .req {
    margin-left: 3px;
    color: var(--color-brand-ink);
  }

  .hint {
    font-size: var(--text-xs);
    color: var(--color-text-dim);
  }

  .disabled label,
  .disabled input {
    cursor: not-allowed;
  }

  .disabled .text {
    color: var(--color-text-dim);
  }
</style>
