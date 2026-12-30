<script lang="ts">
  import { uid } from './field';

  /** 둘 중 하나를 고르는 칸. 선택지가 2~3개이고 늘 보여야 할 때 쓴다. */
  type T = $$Generic<string | boolean>;
  export let value: T;
  export let options: { value: T; label: string }[];
  export let label: string;
  const name = uid('segment');
</script>

<fieldset>
  <legend class="field-label">{label}</legend>
  <div class="track">
    {#each options as option (option.value)}
      <label class:on={value === option.value}>
        <input class="visually-hidden" type="radio" {name} value={option.value} bind:group={value} on:change />
        {option.label}
      </label>
    {/each}
  </div>
</fieldset>

<style>
  fieldset {
    min-width: 0;
    margin: 0;
    padding: 0;
    border: 0;
  }

  legend {
    margin-bottom: 6px;
  }

  .track {
    position: relative;
    display: inline-flex;
    height: var(--control-h);
    padding: 3px;
    border-radius: var(--radius-card);
    background: var(--color-bg-hover);
  }

  label {
    display: flex;
    align-items: center;
    padding: 0 var(--space-4);
    border-radius: 7px;
    color: var(--color-text-muted);
    cursor: pointer;
    transition:
      background-color 0.15s,
      color 0.15s;
  }

  label.on {
    background: var(--color-bg);
    color: var(--color-text);
    font-weight: var(--weight-semibold);
  }

  label:focus-within:has(:focus-visible) {
    outline: var(--focus-ring);
  }
</style>
