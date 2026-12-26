<script lang="ts">
  import logo from '../../../assets/logo.png';
  import type { Token } from '../../../entities/Auth';
  import { getEnvironmentContext } from '../../contexts/EnvironmentContext';
  import { getServiceContext } from '../../contexts/ServiceContext';
  import Badge from '../../design-system/Badge.svelte';
  import Button from '../../design-system/Button.svelte';
  import Input from '../../design-system/Input.svelte';
  import Notice from '../../design-system/Notice.svelte';

  export let onLogin: (token: Token) => void;
  let loading: boolean = false;
  let username: string = '';
  let password: string = '';
  let errorMessage: string | null = null;

  const { authService } = getServiceContext();
  const { APP_ENV } = getEnvironmentContext();

  const onSubmit = async () => {
    loading = true;
    errorMessage = null;
    try {
      const response = await authService.login({ username, password });
      onLogin(response.token);
    } catch (e) {
      console.error(e);
      errorMessage = '아이디와 비밀번호를 확인한 뒤 다시 시도하세요.';
    } finally {
      loading = false;
    }
  };
</script>

<div class="login">
  <form class="pass" on:submit|preventDefault={onSubmit} aria-labelledby="login-title">
    <div class="pass-head">
      <img src={logo} alt="" width="28" height="28" class="logo" />
      <span class="name">SNUTT Admin</span>
      <Badge title="현재 연결된 환경">{APP_ENV}</Badge>
    </div>

    <div class="pass-body">
      <h1 id="login-title">로그인</h1>
      <p class="sub">SNUTT 운영 계정으로 로그인하세요.</p>

      {#if errorMessage}
        <Notice tone="danger" title="로그인하지 못했습니다">{errorMessage}</Notice>
      {/if}

      <div class="fields">
        <Input
          autocomplete="username"
          name="login-username"
          type="text"
          label="아이디"
          required
          bind:value={username}
        />
        <Input
          autocomplete="current-password"
          name="login-password"
          type="password"
          label="비밀번호"
          required
          bind:value={password}
        />
      </div>
    </div>

    <div class="pass-foot">
      <Button type="submit" size="lg" block {loading}>로그인</Button>
      {#if !authService.autoLogin.enabled}
        <p class="note">Prod 에서는 자동 로그인이 되지 않습니다</p>
      {/if}
    </div>
  </form>
</div>

<style>
  .login {
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: var(--space-6);
    background: var(--color-shell);
  }

  .pass {
    width: min(400px, 100%);
    background: var(--color-panel);
    border: 1px solid var(--color-line);
    border-radius: var(--radius-lg);
  }

  .pass-head {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    padding: var(--space-4) var(--space-6);
    border-bottom: 1px dashed var(--color-line);
  }

  .logo {
    border-radius: 7px;
  }

  .name {
    flex: 1;
    font-size: 0.9375rem;
    font-weight: var(--weight-semibold);
    letter-spacing: -0.01em;
  }

  .pass-body {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
    padding: var(--space-6) var(--space-6) var(--space-5);
  }

  h1 {
    font-size: var(--text-2xl);
    font-weight: var(--weight-bold);
    letter-spacing: -0.02em;
    line-height: var(--leading-tight);
  }

  .sub {
    margin-top: calc(var(--space-3) * -1);
    font-size: var(--text-sm);
    color: var(--color-text-muted);
  }

  .fields {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
    margin-top: var(--space-2);
  }

  .pass-foot {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    padding: var(--space-5) var(--space-6) var(--space-6);
    border-top: 1px dashed var(--color-line);
  }

  .note {
    font-size: var(--text-xs);
    color: var(--color-text-dim);
    text-align: center;
  }
</style>
