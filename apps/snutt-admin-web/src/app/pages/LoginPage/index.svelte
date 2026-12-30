<script lang="ts">
  import logo from '../../../assets/logo.png';
  import type { Token } from '../../../entities/Auth';
  import { getEnvironmentContext } from '../../contexts/EnvironmentContext';
  import { getServiceContext } from '../../contexts/ServiceContext';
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
  <form class="card" on:submit|preventDefault={onSubmit}>
    <h1>
      <img src={logo} alt="" width="28" height="28" />
      SNUTT Admin <span class="muted">{APP_ENV}</span>
    </h1>

    {#if errorMessage}
      <Notice tone="danger" title="로그인하지 못했습니다">{errorMessage}</Notice>
    {/if}

    <Input autocomplete="username" name="login-username" type="text" label="아이디" required bind:value={username} />
    <Input
      autocomplete="current-password"
      name="login-password"
      type="password"
      label="비밀번호"
      required
      bind:value={password}
    />
    <Button type="submit" {loading}>로그인</Button>
    {#if !authService.autoLogin.enabled}
      <p class="muted">prod에서는 새로고침하면 다시 로그인해야 합니다.</p>
    {/if}
  </form>
</div>

<style>
  .login {
    flex: 1;
    display: grid;
    place-items: center;
    padding: var(--space-6);
  }

  form {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
    width: min(360px, 100%);
    padding: var(--space-8);
    border-radius: var(--radius-dialog);
    --color-bg-input: var(--color-bg);
  }

  h1 {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    margin-bottom: var(--space-2);
    font-size: var(--text-lg);
    font-weight: var(--weight-semibold);
  }

  h1 span {
    font-weight: var(--weight-regular);
  }

  p {
    font-size: var(--text-sm);
  }
</style>
