<script lang="ts">
  import { afterUpdate } from 'svelte';
  import { useLocation } from 'svelte-routing';

  import logo from '../../assets/logo.png';
  import { getEnvironmentContext } from '../contexts/EnvironmentContext';
  import Button from '../design-system/Button.svelte';
  import Icon from '../design-system/Icon.svelte';
  import Link from '../design-system/Link.svelte';
  import { isSectionActive, NAV_GROUPS } from '../navigation';
  import ThemeToggle from './ThemeToggle.svelte';

  export let onLogout: () => void;

  const { APP_ENV } = getEnvironmentContext();

  // must be rendered inside <Router>
  const location = useLocation();

  // narrow layout: the menu is a scrollable row, keep the current item visible
  let list: HTMLDivElement;
  afterUpdate(() => {
    const active = list.querySelector<HTMLElement>('[aria-current="page"]');
    if (!active || list.scrollWidth <= list.clientWidth) return;
    const a = active.getBoundingClientRect();
    const l = list.getBoundingClientRect();
    list.scrollLeft += a.left - l.left - (l.width - a.width) / 2;
  });
</script>

<nav class="side-nav" aria-label="관리 메뉴">
  <Link variant="plain" class="home-link" href="/">
    <img src={logo} alt="" width="26" height="26" />
    <span>SNUTT Admin<small>{APP_ENV}</small></span>
  </Link>

  <div class="groups" bind:this={list}>
    {#each NAV_GROUPS as group (group.label)}
      <div class="group">
        <p>{group.label}</p>
        <ul>
          {#each group.sections as section (section.href)}
            {@const active = isSectionActive($location.pathname, section.href)}
            <li>
              <Link
                variant="plain"
                href={section.href}
                class={active ? 'nav-item active' : 'nav-item'}
                aria-current={active ? 'page' : undefined}
              >
                <Icon name={section.icon} />
                {section.label}
              </Link>
            </li>
          {/each}
        </ul>
      </div>
    {/each}
  </div>

  <div class="footer">
    <ThemeToggle />
    <Button variant="ghost" type="button" on:click={onLogout}>로그아웃</Button>
  </div>
</nav>

<style>
  .side-nav {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: var(--space-6) var(--space-3) var(--space-5);
    background: var(--color-bg-side);
    overflow-y: auto;
  }

  .side-nav :global(.home-link) {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 var(--space-3);
    font-size: var(--text-lg);
    font-weight: var(--weight-bold);
    line-height: var(--leading-tight);
  }

  small {
    display: block;
    font-size: var(--text-xs);
    font-weight: var(--weight-regular);
    color: var(--color-text-muted);
  }

  .groups {
    display: flex;
    flex-direction: column;
    gap: var(--space-6);
    margin-top: var(--space-8);
  }

  .group p {
    margin-bottom: 6px;
    padding: 0 var(--space-3);
    font-size: var(--text-sm);
    color: var(--color-text-muted);
  }

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .side-nav :global(.nav-item) {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 40px;
    padding: 0 var(--space-3);
    border-radius: var(--radius-card);
    color: var(--color-text-muted);
    font-weight: var(--weight-medium);
    white-space: nowrap;
    transition: background-color 0.15s;
  }

  .side-nav :global(.nav-item:hover) {
    background: var(--color-bg-hover);
  }

  .side-nav :global(.nav-item.active) {
    background: var(--color-bg-hover);
    color: var(--color-text);
    font-weight: var(--weight-semibold);
  }

  .side-nav :global(.nav-item.active svg) {
    color: var(--color-brand);
  }

  .side-nav :global(.nav-item:focus-visible) {
    outline-offset: -2px;
  }

  .footer {
    display: flex;
    justify-content: space-between;
    margin-top: auto;
    padding: var(--space-5) var(--space-3) 0;
    color: var(--color-text-muted);
  }

  /* 좁은 화면: 이름과 로그아웃 한 줄, 그 아래 가로 스크롤 메뉴 한 줄 */
  @media (max-width: 760px) {
    .side-nav {
      display: grid;
      grid-template-columns: 1fr auto;
      align-items: center;
      gap: var(--space-2);
      height: auto;
      padding: var(--space-3) var(--space-2) var(--space-2);
      overflow: visible;
    }

    .groups {
      grid-row: 2;
      grid-column: 1 / -1;
      flex-direction: row;
      gap: 0;
      min-width: 0;
      margin: 0;
      overflow-x: auto;
    }

    .group p {
      display: none;
    }

    ul {
      display: flex;
    }

    .footer {
      gap: var(--space-5);
      margin: 0;
      padding: 0 var(--space-3);
    }
  }
</style>
