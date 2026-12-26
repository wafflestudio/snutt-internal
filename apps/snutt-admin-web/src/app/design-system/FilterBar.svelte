<script lang="ts">
  import { createEventDispatcher } from 'svelte';

  import { setSegmentContext } from './field';

  /**
   * Boarding-pass strip form: segments separated by dashed rules, primary action flush right.
   * Put <Segment> children inside; Input / Select inside a Segment render "bare".
   * Events: on:submit (default prevented)
   * Props: submitLabel ('조회'), loading, disabled (submit button), label (aria-label of the form)
   * Slots: default (segments), action (replace the submit button)
   */
  export let submitLabel = '조회';
  export let loading = false;
  export let disabled = false;
  export let label: string | undefined = undefined;
  let klass = '';
  export { klass as class };

  setSegmentContext();
  const dispatch = createEventDispatcher<{ submit: SubmitEvent }>();
</script>

<form
  class="strip {klass}"
  aria-label={label}
  aria-busy={loading || undefined}
  on:submit|preventDefault={(e) => dispatch('submit', e)}
>
  <div class="segments"><slot /></div>
  {#if $$slots.action}
    <slot name="action" />
  {:else}
    <button class="go" type="submit" disabled={disabled || loading} aria-busy={loading || undefined}>
      {#if loading}<span class="spinner" aria-hidden="true" />{/if}
      {submitLabel}
    </button>
  {/if}
</form>

<style>
  .strip {
    display: flex;
    align-items: stretch;
    min-height: var(--strip-h);
    background: var(--color-panel);
    border: 1px solid var(--color-line);
    border-radius: var(--radius-lg);
    overflow: hidden;
  }

  .segments {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-wrap: wrap;
    align-items: stretch;
  }

  .go {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    padding: 0 var(--space-8);
    border: 0;
    background: var(--color-brand);
    color: var(--color-brand-contrast);
    font-size: var(--text-lg);
    font-weight: var(--weight-bold);
    letter-spacing: -0.01em;
    cursor: pointer;
    transition: background-color var(--dur-fast) var(--ease-out);
  }

  .go:hover:not(:disabled) {
    background: var(--color-brand-hover);
  }

  .go:active:not(:disabled) {
    background: var(--color-brand-active);
  }

  .go:focus-visible {
    outline: var(--focus-ring-width) solid var(--color-brand-contrast);
    outline-offset: -5px;
  }

  .go:disabled {
    cursor: not-allowed;
    background: var(--color-panel-2);
    color: var(--color-text-dim);
    border-left: 1px solid var(--color-line-2);
  }

  .go[aria-busy='true'] {
    cursor: progress;
    background: var(--color-brand);
    color: var(--color-brand-contrast);
    opacity: 0.75;
  }

  .spinner {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 2px solid currentColor;
    border-right-color: transparent;
    animation: spin 0.7s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .spinner {
      animation: none;
    }
  }

  @media (max-width: 720px) {
    .strip,
    .segments {
      flex-direction: column;
      flex-wrap: nowrap;
    }

    /* Segment sets its width inline */
    .segments :global(.seg) {
      flex: none !important;
      width: auto !important;
      border-right: 0;
      border-bottom: 1px dashed var(--color-line);
    }

    .segments :global(.seg:last-child) {
      border-bottom: 0;
    }

    .go {
      justify-content: center;
      min-height: var(--control-h-lg);
    }
  }
</style>
