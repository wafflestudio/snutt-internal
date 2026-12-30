<script lang="ts">
  import { uid } from './field';

  /** label 은 항상 보인다. width 를 주면 그 폭으로 고정된다. 나머지 속성은 <input> 으로 넘긴다. */
  export let value: string | number | undefined | null;
  export let label: string;
  export let required = false;
  export let hint: string | undefined = undefined;
  export let error: string | undefined | null = undefined;
  export let width: string | undefined = undefined;
  export let id: string = uid('input');

  $: describedBy = [error ? `${id}-error` : null, hint ? `${id}-hint` : null].filter(Boolean).join(' ') || undefined;
</script>

<div class="field" style:width>
  <label for={id} class="field-label"
    >{label}{#if required}<span class="field-required" aria-hidden="true">*</span>{/if}</label
  >
  <input
    {id}
    bind:value
    {required}
    class="control"
    aria-invalid={error ? true : undefined}
    aria-describedby={describedBy}
    {...$$restProps}
    on:input
    on:change
    on:blur
    on:focus
    on:keydown
  />
  {#if hint}<p class="field-hint" id="{id}-hint">{hint}</p>{/if}
  {#if error}<p class="field-error" id="{id}-error" role="alert">{error}</p>{/if}
</div>
