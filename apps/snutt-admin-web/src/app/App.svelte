<script lang="ts">
  import './theme.css';
  import './app.css';
  import './zIndex.css';

  import { QueryClient, QueryClientProvider } from '@tanstack/svelte-query';
  import { Route, Router } from 'svelte-routing';

  import type { Token } from '../entities/Auth';
  import Header from './components/Header.svelte';
  import SideNav from './components/SideNav.svelte';
  import ThemeToggle from './components/ThemeToggle.svelte';
  import { getServiceContext } from './contexts/ServiceContext';
  import ConfigDetailPage from './pages/ConfigDetailPage/index.svelte';
  import ConfigPage from './pages/ConfigPage/index.svelte';
  import DailyClassTypePage from './pages/DailyClassTypePage/index.svelte';
  import DiaryPage from './pages/DiaryPage/index.svelte';
  import HomePage from './pages/HomePage/index.svelte';
  import LoginPage from './pages/LoginPage/index.svelte';
  import MailLogPage from './pages/MailLogPage/index.svelte';
  import NotFoundPage from './pages/NotFoundPage/index.svelte';
  import PopupPage from './pages/PopupPage/index.svelte';
  import PushNotificationPage from './pages/PushNotificationPage/index.svelte';
  import UserSearchPage from './pages/UserSearchPage/index.svelte';

  const queryClient = new QueryClient();
  const { authService } = getServiceContext();

  let token: Token | null = authService.autoLogin.enabled ? authService.autoLogin.initialToken : null;

  const onLogout = () => {
    authService.logout();
    token = null;
  };

  const onLogin = (loginToken: Token) => {
    token = loginToken;
  };
</script>

<QueryClientProvider client={queryClient}>
  {#if token}
    <Router>
      <div class="shell">
        <div class="top"><Header {onLogout} /></div>
        <div class="nav">
          <SideNav>
            <svelte:fragment slot="footer"><ThemeToggle /></svelte:fragment>
          </SideNav>
        </div>
        <main class="main">
          <Route path="/"><HomePage /></Route>
          <Route path="/config"><ConfigPage /></Route>
          <Route path="/config/:configName" let:params>
            <ConfigDetailPage configName={params.configName} {token} />
          </Route>
          <Route path="/push-notification"><PushNotificationPage {token} /></Route>
          <Route path="/popup"><PopupPage {token} /></Route>
          <Route path="/diary"><DiaryPage {token} /></Route>
          <Route path="/daily-class-type"><DailyClassTypePage {token} /></Route>
          <Route path="/user-search"><UserSearchPage {token} /></Route>
          <Route path="/mail-logs"><MailLogPage {token} /></Route>
          <Route path="*"><NotFoundPage /></Route>
        </main>
      </div>
    </Router>
  {:else}
    <LoginPage {onLogin} />
    <div class="login-theme"><ThemeToggle /></div>
  {/if}
</QueryClientProvider>

<style>
  .shell {
    display: grid;
    grid-template-columns: var(--shell-nav-w) minmax(0, 1fr);
    grid-template-rows: var(--shell-top-h) minmax(0, 1fr);
    height: 100vh;
    background: var(--color-shell);
  }

  .top {
    grid-column: 1 / -1;
    z-index: var(--z-index-nav);
  }

  .nav {
    min-height: 0;
  }

  .main {
    min-width: 0;
    min-height: 0;
    overflow: auto;
    padding: var(--space-7) var(--space-8) var(--space-12);
  }

  .login-theme {
    position: fixed;
    top: var(--space-4);
    right: var(--space-4);
  }

  @media (max-width: 760px) {
    .shell {
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: var(--shell-top-h) auto minmax(0, 1fr);
    }

    .main {
      padding: var(--space-5) var(--space-4) var(--space-10);
    }
  }
</style>
