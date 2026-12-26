<script lang="ts">
  import { inSegment, uid } from './field';

  /**
   * value (bind), label (required for a11y), required, hideLabel, hint, error (message → error state),
   * mono (for IDs / codes / numbers), disabled. Other attributes go to <input>.
   */
  export let value: string | number | undefined | null;
  export let label: string;
  export let required = false;
  export let hideLabel = false;
  export let hint: string | undefined = undefined;
  export let error: string | undefined | null = undefined;
  export let mono = false;
  export let id: string = uid('input');
  let klass = '';
  export { klass as class };

  const bare = inSegment();
  $: describedBy = [error ? `${id}-error` : null, hint ? `${id}-hint` : null].filter(Boolean).join(' ') || undefined;
</script>

<div class="field {klass}" class:bare class:invalid={!!error}>
  <label for={id} class="field-label" class:visually-hidden={hideLabel}>
    {label}{#if required}<span class="req" aria-hidden="true">*</span>{/if}
  </label>
  <input
    {id}
    bind:value
    {required}
    class="control"
    class:mono
    aria-invalid={error ? true : undefined}
    aria-describedby={describedBy}
    {...$$restProps}
    on:input
    on:change
    on:blur
    on:focus
    on:keydown
  />
  {#if hint && !error}<p class="hint" id="{id}-hint">{hint}</p>{/if}
  {#if error}<p class="error" id="{id}-error" role="alert">{error}</p>{/if}
</div>

<style>
  .field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    flex: 1;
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

  .control {
    width: 100%;
    height: var(--control-h);
    padding: 0 var(--space-3);
    background: var(--color-panel);
    border: 1px solid var(--color-line);
    border-radius: var(--radius-md);
    color: var(--color-text);
    font-size: var(--text-md);
    font-variant-numeric: tabular-nums;
    transition:
      border-color var(--dur-fast) var(--ease-out),
      background-color var(--dur-fast) var(--ease-out);
  }

  .control::placeholder {
    font-family: var(--font-sans);
    color: var(--color-text-dim);
  }

  .control:hover:not(:disabled) {
    border-color: var(--color-line-strong);
  }

  .control:focus-visible {
    outline: var(--focus-ring-width) solid var(--color-focus);
    outline-offset: 1px;
    border-color: var(--color-line-strong);
  }

  .control:disabled {
    cursor: not-allowed;
    background: var(--color-panel-2);
    color: var(--color-text-dim);
  }

  .control.mono {
    font-family: var(--font-mono);
    font-size: var(--text-sm);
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

  /* inside a FilterBar segment: boarding-pass field */
  .bare {
    gap: 4px;
  }

  .bare .control {
    height: auto;
    padding: 0;
    background: none;
    border: 0;
    border-radius: 0;
    font-size: var(--text-lg);
    font-weight: var(--weight-medium);
  }

  .bare .control:focus-visible {
    outline: none;
  }

  .bare .control.mono {
    font-size: var(--text-md);
  }
</style>
