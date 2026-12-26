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
  <p class="group-label" id="nav-group-manage">관리</p>
  <ul bind:this={list} aria-labelledby="nav-group-manage">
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
    padding: var(--space-5) var(--space-3) var(--space-3);
    border-right: 1px solid var(--color-line);
    background: var(--color-shell);
    overflow-y: auto;
  }

  .group-label {
    padding: 0 var(--space-3) 10px;
    font-size: var(--text-2xs);
    font-weight: var(--weight-semibold);
    letter-spacing: var(--tracking-label);
    text-transform: uppercase;
    color: var(--color-text-dim);
  }

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .side-nav :global(.nav-item) {
    display: block;
    padding: 9px var(--space-3);
    border-left: 3px solid transparent;
    border-radius: 0 var(--radius-md) var(--radius-md) 0;
    font-size: var(--text-md);
    color: var(--color-text-muted);
    transition:
      background-color var(--dur-fast) var(--ease-out),
      color var(--dur-fast) var(--ease-out),
      border-color var(--dur-fast) var(--ease-out);
  }

  .side-nav :global(.nav-item:hover) {
    color: var(--color-text);
    background: var(--color-panel);
  }

  .side-nav :global(.nav-item.active) {
    color: var(--color-text);
    background: var(--color-panel);
    border-left-color: var(--color-brand);
    font-weight: var(--weight-semibold);
  }

  .side-nav :global(.nav-item:focus-visible) {
    outline-offset: -2px;
  }

  .footer {
    margin-top: auto;
    padding-top: var(--space-4);
  }

  /* narrow: one scrollable row under the top bar */
  @media (max-width: 760px) {
    .side-nav {
      flex-direction: row;
      align-items: center;
      gap: var(--space-2);
      height: auto;
      padding: 0 var(--space-3);
      border-right: 0;
      border-bottom: 1px solid var(--color-line);
      overflow: visible;
    }

    .group-label {
      display: none;
    }

    ul {
      flex: 1;
      min-width: 0;
      flex-direction: row;
      overflow-x: auto;
    }

    .side-nav :global(.nav-item) {
      padding: var(--space-3);
      border-left: 0;
      border-bottom: 3px solid transparent;
      border-radius: 0;
      white-space: nowrap;
    }

    .side-nav :global(.nav-item.active) {
      border-bottom-color: var(--color-brand);
    }

    .footer {
      flex: none;
      margin: 0;
      padding: 0;
    }
  }
</style>
