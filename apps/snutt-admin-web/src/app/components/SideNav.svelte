<script lang="ts">
  import { afterUpdate } from 'svelte';
  import { useLocation } from 'svelte-routing';

  import Link from '../design-system/Link.svelte';
  import { isSectionActive, NAV_SECTIONS } from '../navigation';

  // must be rendered inside <Router>
  const location = useLocation();

  // narrow layout: the menu is a scrollable row, keep the current item visible
  let list: HTMLUListElement;
  afterUpdate(() => {
    const active = list.querySelector<HTMLElement>('[aria-current="page"]');
    if (!active || list.scrollWidth <= list.clientWidth) return;
    const a = active.getBoundingClientRect();
    const l = list.getBoundingClientRect();
    list.scrollLeft += a.left - l.left - (l.width - a.width) / 2;
  });
</script>

<nav class="side-nav" aria-label="관리 메뉴">
  <ul bind:this={list}>
    {#each NAV_SECTIONS as section (section.href)}
      {@const active = isSectionActive($location.pathname, section.href)}
      <li>
        <Link
          variant="plain"
          href={section.href}
          class={active ? 'nav-item active' : 'nav-item'}
          aria-current={active ? 'page' : undefined}
        >
          {section.label}
        </Link>
      </li>
    {/each}
  </ul>
  <div class="footer"><slot name="footer" /></div>
</nav>

<style>
  .side-nav {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: var(--space-3) var(--space-2);
    border-right: 1px solid var(--color-line);
    background: var(--color-bg-side);
    overflow-y: auto;
  }

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .side-nav :global(.nav-item) {
    display: block;
    padding: 6px 10px;
    border-radius: var(--radius);
    white-space: nowrap;
  }

  .side-nav :global(.nav-item:hover) {
    background: var(--color-bg-hover);
  }

  .side-nav :global(.nav-item.active) {
    background: var(--color-bg-hover);
    font-weight: var(--weight-semibold);
  }

  .side-nav :global(.nav-item:focus-visible) {
    outline-offset: -2px;
  }

  .footer {
    margin-top: auto;
    padding: var(--space-3) 10px 0;
  }

  /* 좁은 화면: 상단 바 아래 가로 스크롤 한 줄 */
  @media (max-width: 760px) {
    .side-nav {
      flex-direction: row;
      align-items: center;
      height: auto;
      padding: var(--space-1) var(--space-2);
      border-right: 0;
      border-bottom: 1px solid var(--color-line);
      overflow: visible;
    }

    ul {
      flex: 1;
      display: flex;
      min-width: 0;
      overflow-x: auto;
    }

    .footer {
      flex: none;
      margin: 0;
      padding: 0 10px;
    }
  }
</style>
