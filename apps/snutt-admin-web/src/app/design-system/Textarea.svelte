<script lang="ts">
  import { uid } from './field';

  /** mono 는 JSON 입력에만 쓴다. 나머지 속성은 <textarea> 로 넘긴다. */
  export let value: string | undefined | null;
  export let label: string;
  export let required = false;
  export let hint: string | undefined = undefined;
  export let error: string | undefined | null = undefined;
  export let mono = false;
  export let id: string = uid('textarea');

  $: describedBy = [error ? `${id}-error` : null, hint ? `${id}-hint` : null].filter(Boolean).join(' ') || undefined;
</script>

<div class="field">
  <label for={id} class="field-label"
    >{label}{#if required}<span class="field-required" aria-hidden="true">*</span>{/if}</label
  >
  <textarea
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
    on:keydown
  />
  {#if hint}<p class="field-hint" id="{id}-hint">{hint}</p>{/if}
  {#if error}<p class="field-error" id="{id}-error" role="alert">{error}</p>{/if}
</div>

<style>
  textarea {
    height: auto;
    padding: 6px 10px;
    line-height: var(--leading-normal);
    resize: vertical;
  }

  .mono {
    font-family: var(--font-mono);
    font-size: var(--text-sm);
    tab-size: 2;
  }
</style>
