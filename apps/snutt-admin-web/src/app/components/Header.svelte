<script lang="ts">
  import logo from '../../assets/logo.png';
  import { getEnvironmentContext } from '../contexts/EnvironmentContext';
  import Button from '../design-system/Button.svelte';
  import Link from '../design-system/Link.svelte';

  const { APP_ENV } = getEnvironmentContext();

  export let onLogout: () => void;
</script>

<header>
  <Link variant="plain" class="home-link" href="/">
    <img src={logo} alt="" width="24" height="24" />
    SNUTT Admin
  </Link>
  <span class="muted">{APP_ENV}</span>
  <Button variant="ghost" type="button" on:click={onLogout}>로그아웃</Button>
</header>

<style>
  header {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    height: var(--shell-top-h);
    padding: 0 18px;
    border-bottom: 1px solid var(--color-line);
    background: var(--color-bg-side);
  }

  header :global(.home-link) {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    font-weight: var(--weight-semibold);
  }

  span {
    flex: 1;
  }
</style>
