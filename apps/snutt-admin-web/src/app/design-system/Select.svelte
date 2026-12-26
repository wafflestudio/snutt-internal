<script lang="ts">
  import { inSegment, uid } from './field';

  /**
   * value (bind), values [{ value, label }], label, required, hideLabel, hint, error, disabled.
   * Renders bare inside a FilterBar segment.
   */
  export let value: string | undefined | null;
  export let values: { value: string; label: string }[];
  export let label: string;
  export let required = false;
  export let hideLabel = false;
  export let hint: string | undefined = undefined;
  export let error: string | undefined | null = undefined;
  export let disabled = false;
  export let id: string = uid('select');
  let klass = '';
  export { klass as class };

  const bare = inSegment();
  $: describedBy = [error ? `${id}-error` : null, hint ? `${id}-hint` : null].filter(Boolean).join(' ') || undefined;
</script>

<div class="field {klass}" class:bare class:invalid={!!error}>
  <label for={id} class="field-label" class:visually-hidden={hideLabel}>
    {label}{#if required}<span class="req" aria-hidden="true">*</span>{/if}
  </label>
  <div class="wrap">
    <select
      {id}
      {required}
      {disabled}
      bind:value
      class="control"
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy}
      on:change
    >
      {#each values as option (option.value)}
        <option value={option.value}>{option.label}</option>
      {/each}
    </select>
    <svg class="chevron" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
    </svg>
  </div>
  {#if hint && !error}<p class="hint" id="{id}-hint">{hint}</p>{/if}
  {#if error}<p class="error" id="{id}-error" role="alert">{error}</p>{/if}
</div>

<style>
  .field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
  }

  .field-label {
    font-size: var(--text-2xs);
    font-weight: var(--weight-semibold);
    letter-spacing: var(--tracking-label);
    text-transform: uppercase;
    color: var(--color-text-dim);
    line-height: var(--leading-tight);
  }

  .req {
    margin-left: 3px;
    color: var(--color-brand-ink);
  }

  .wrap {
    position: relative;
    display: flex;
    align-items: center;
  }

  .control {
    appearance: none;
    width: 100%;
    height: var(--control-h);
    padding: 0 var(--space-8) 0 var(--space-3);
    background: var(--color-panel);
    border: 1px solid var(--color-line);
    border-radius: var(--radius-md);
    color: var(--color-text);
    font-size: var(--text-md);
    cursor: pointer;
    transition: border-color var(--dur-fast) var(--ease-out);
  }

  .control:hover:not(:disabled) {
    border-color: var(--color-line-strong);
  }

  .control:focus-visible {
    outline: var(--focus-ring-width) solid var(--color-focus);
    outline-offset: 1px;
  }

  .control:disabled {
    cursor: not-allowed;
    background: var(--color-panel-2);
    color: var(--color-text-dim);
  }

  .control option {
    background: var(--color-panel);
    color: var(--color-text);
  }

  .chevron {
    position: absolute;
    right: var(--space-3);
    pointer-events: none;
    color: var(--color-text-dim);
  }

  .invalid .control {
    border-color: var(--color-danger);
  }

  .hint,
  .error {
    margin: 0;
    font-size: var(--text-xs);
    line-height: var(--leading-tight);
  }

  .hint {
    color: var(--color-text-dim);
  }

  .error {
    color: var(--color-danger-ink);
    font-weight: var(--weight-medium);
  }

  .bare {
    gap: 4px;
  }

  .bare .control {
    height: auto;
    padding: 0 var(--space-6) 0 0;
    background: none;
    border: 0;
    border-radius: 0;
    font-size: var(--text-lg);
    font-weight: var(--weight-medium);
  }

  .bare .control:focus-visible {
    outline: none;
  }

  .bare .chevron {
    right: 0;
  }
</style>
