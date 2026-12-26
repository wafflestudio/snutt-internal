<script lang="ts">
  import { link } from 'svelte-routing';

  /**
   * Client-side route link (svelte-routing `link` action).
   * variant: block (default, legacy padded flex row) | inline (underlined brand text) | plain (no styling)
   * Any other attribute (aria-current, title, …) goes to <a>.
   */
  export let href: string;
  export let variant: 'block' | 'inline' | 'plain' = 'block';
  let klass = '';
  export { klass as class };
</script>

<a {href} {...$$restProps} class="lnk {variant} {klass}" use:link on:click><slot /></a>

<style>
  .lnk {
    color: var(--color-text);
    transition:
      color var(--dur-fast) var(--ease-out),
      background-color var(--dur-fast) var(--ease-out),
      text-decoration-color var(--dur-fast) var(--ease-out);
  }

  .lnk:focus-visible {
    outline: var(--focus-ring-width) solid var(--color-focus);
    outline-offset: var(--focus-ring-offset);
    border-radius: var(--radius-sm);
  }

  .block {
    display: flex;
    align-items: center;
    padding: 10px 20px;
  }

  .block:hover {
    color: var(--color-brand-ink);
  }

  .inline {
    color: var(--color-brand-ink);
    text-decoration: underline;
    text-decoration-color: color-mix(in srgb, currentColor 40%, transparent);
    text-underline-offset: 3px;
  }

  .inline:hover {
    text-decoration-color: currentColor;
  }

  .plain {
    color: inherit;
  }
</style>
