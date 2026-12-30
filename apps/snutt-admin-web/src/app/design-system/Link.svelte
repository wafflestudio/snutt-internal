<script lang="ts">
  import { link } from 'svelte-routing';

  /** 라우터 링크. inline: 밑줄 있는 본문 링크 | plain: 꾸밈 없음. 나머지 속성은 <a> 로 넘긴다. */
  export let href: string;
  export let variant: 'inline' | 'plain' = 'inline';
  let klass = '';
  export { klass as class };
</script>

<a {href} {...$$restProps} class="{variant} {klass}" use:link on:click><slot /></a>

<style>
  .inline {
    text-decoration: underline;
    text-decoration-color: var(--color-line-strong);
    text-underline-offset: 3px;
  }

  .inline:hover {
    text-decoration-color: currentColor;
  }
</style>
