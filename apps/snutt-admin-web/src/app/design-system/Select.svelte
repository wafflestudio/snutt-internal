<script lang="ts">
  import { uid } from './field';

  export let value: string | undefined | null;
  export let values: { value: string; label: string }[];
  export let label: string;
  export let required = false;
  export let disabled = false;
  export let width: string | undefined = undefined;
  export let id: string = uid('select');
</script>

<div class="field" style:width>
  <label for={id} class="field-label"
    >{label}{#if required}<span class="field-required" aria-hidden="true">*</span>{/if}</label
  >
  <select {id} {required} {disabled} bind:value class="control" on:change>
    {#each values as option (option.value)}
      <option value={option.value}>{option.label}</option>
    {/each}
  </select>
</div>

<style>
  select {
    padding-right: var(--space-1);
    cursor: pointer;
  }

  option {
    background: var(--color-bg-input);
    color: var(--color-text);
  }
</style>
