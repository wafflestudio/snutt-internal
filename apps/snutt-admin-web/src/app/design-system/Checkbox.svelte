<script lang="ts">
  import { uid } from './field';

  export let checked: boolean;
  export let label: string;
  export let disabled = false;
  export let id: string = uid('checkbox');
</script>

<label for={id}>
  <input {id} type="checkbox" bind:checked {disabled} on:change />
  {label}
</label>

<style>
  label {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    cursor: pointer;
  }

  input {
    flex: none;
    width: 15px;
    height: 15px;
    margin: 0;
    cursor: inherit;
  }
</style>
