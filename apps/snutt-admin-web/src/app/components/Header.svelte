<script lang="ts">
  import logo from '../../assets/logo.png';
  import { getEnvironmentContext } from '../contexts/EnvironmentContext';
  import Badge from '../design-system/Badge.svelte';
  import Button from '../design-system/Button.svelte';
  import Icon from '../design-system/Icon.svelte';
  import Link from '../design-system/Link.svelte';

  const { APP_ENV } = getEnvironmentContext();

  export let onLogout: () => void;
</script>

<header class="top-bar">
  <Link variant="plain" class="home-link" href="/" aria-label="SNUTT Admin 홈">
    <img src={logo} class="logo" alt="" width="26" height="26" />
    <span class="name">SNUTT Admin</span>
  </Link>
  <Badge title="현재 연결된 환경">{APP_ENV}</Badge>
  <span class="spacer" />
  <Button variant="third" size="sm" on:click={onLogout}>
    <Icon name="logout" size={14} />
    로그아웃
  </Button>
</header>

<style>
  .top-bar {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    height: var(--shell-top-h);
    padding: 0 var(--space-6);
    border-bottom: 1px solid var(--color-line);
    background: var(--color-shell);
  }

  .top-bar :global(.home-link) {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    border-radius: var(--radius-md);
  }

  .logo {
    width: 26px;
    height: 26px;
    border-radius: 7px;
    object-fit: cover;
  }

  .name {
    font-size: 0.9375rem;
    font-weight: var(--weight-semibold);
    letter-spacing: -0.01em;
  }

  .spacer {
    flex: 1;
  }
</style>
