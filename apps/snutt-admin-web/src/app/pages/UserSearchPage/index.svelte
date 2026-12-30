<script lang="ts">
  import { createMutation } from '@tanstack/svelte-query';

  import type { Token } from '../../../entities/Auth';
  import { AUTH_PROVIDER_LABEL } from '../../../entities/User';
  import { getServiceContext } from '../../contexts/ServiceContext';
  import ExpandRow from '../../design-system/ExpandRow.svelte';
  import FilterBar from '../../design-system/FilterBar.svelte';
  import Input from '../../design-system/Input.svelte';
  import ListState from '../../design-system/ListState.svelte';
  import PageHeader from '../../design-system/PageHeader.svelte';
  import Status from '../../design-system/Status.svelte';

  export let token: Token;

  const { userService } = getServiceContext();

  let email = '';
  let lastEmail: string | null = null;

  const mutation = createMutation({
    mutationFn: (req: { email: string }) => userService.searchUsersByEmail({ email: req.email, token }),
  });

  $: isValid = email.trim().length > 0 && !$mutation.isPending;

  const onSubmit = () => {
    if (!isValid) return;
    lastEmail = email;
    $mutation.mutate({ email });
  };

  const onRetry = () => {
    if (lastEmail !== null) $mutation.mutate({ email: lastEmail });
  };

  const pad = (n: number) => String(n).padStart(2, '0');
  const toDate = (value: string | number) => {
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? null : d;
  };
  const formatTime = (d: Date) => `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  const formatDay = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

  $: users = $mutation.data ?? [];
</script>

<div class="page">
  <PageHeader title="유저 검색" />

  <FilterBar
    label="유저 검색"
    hint="대소문자까지 정확히 일치해야 합니다. 비활성 유저도 나옵니다."
    loading={$mutation.isPending}
    disabled={!isValid}
    on:submit={onSubmit}
  >
    <Input
      required
      label="이메일"
      width="320px"
      bind:value={email}
      placeholder="example@snu.ac.kr"
      autocomplete="off"
      spellcheck="false"
    />
  </FilterBar>

  {#if !$mutation.isIdle}
    <ListState
      loading={$mutation.isPending}
      error={$mutation.isError ? $mutation.error ?? '알 수 없는 오류' : undefined}
      onRetry={lastEmail !== null ? onRetry : undefined}
      empty={users.length === 0}
      emptyText="일치하는 유저가 없습니다. 소셜 로그인 유저는 소셜 계정 이메일과 다를 수 있습니다."
    >
      <p class="total muted">{users.length}명</p>
      <ul class="rows">
        {#each users as user (user.id)}
          {@const lastLogin = toDate(user.lastLoginTimestamp)}
          {@const regDate = toDate(user.regDate)}
          <ExpandRow open={users.length === 1} columns="minmax(0, 4fr) minmax(0, 4fr) minmax(0, 3fr) max-content">
            <svelte:fragment slot="summary">
              <span class="name">
                <strong>{user.nickname}</strong>
                {#if !user.active}<Status tone="danger">비활성</Status>{/if}
                {#if user.isAdmin}<Status tone="muted">관리자</Status>{/if}
              </span>
              <span class="brief">{user.localId ?? '아이디 없음'}</span>
              <span class="brief">{user.authProviders.map((p) => AUTH_PROVIDER_LABEL[p]).join(', ') || '-'}</span>
              <span class="brief tnum">{lastLogin ? `${formatDay(lastLogin)} 로그인` : '-'}</span>
            </svelte:fragment>
            <div class="columns">
              <dl class="kv">
                <dt>이메일</dt>
                <dd>
                  {user.email ?? '-'}
                  {#if user.isEmailVerified === false}
                    <Status tone="warning">미인증</Status>
                  {:else if user.isEmailVerified}
                    <Status tone="muted">인증</Status>
                  {/if}
                </dd>
                <dt>아이디</dt>
                <dd>{user.localId ?? '-'}</dd>
                <dt>로그인 수단</dt>
                <dd>{user.authProviders.map((p) => AUTH_PROVIDER_LABEL[p]).join(', ') || '-'}</dd>
                <dt>최근 로그인</dt>
                <dd class="tnum">{lastLogin ? `${formatDay(lastLogin)} ${formatTime(lastLogin)}` : '-'}</dd>
                <dt>상태</dt>
                <dd>{user.active ? '활성' : '비활성'}{user.isAdmin ? ', 관리자' : ''}</dd>
                <dt>가입일</dt>
                <dd class="tnum">{regDate ? formatDay(regDate) : user.regDate}</dd>
                <dt>유저 ID</dt>
                <dd>{user.id}</dd>
              </dl>
              <section aria-label="{user.nickname}의 소셜 계정">
                <h3>소셜 계정</h3>
                <dl class="kv">
                  <dt>구글</dt>
                  <dd>{user.socialAccounts.googleEmail ?? '-'}</dd>
                  <dt>카카오</dt>
                  <dd>{user.socialAccounts.kakaoEmail ?? '-'}</dd>
                  <dt>애플</dt>
                  <dd>{user.socialAccounts.appleEmail ?? '-'}</dd>
                  <dt>페이스북</dt>
                  <dd>{user.socialAccounts.facebookName ?? '-'}</dd>
                </dl>
              </section>
            </div>
          </ExpandRow>
        {/each}
      </ul>
    </ListState>
  {/if}
</div>

<style>
  .total {
    margin-bottom: var(--space-2);
    font-size: var(--text-sm);
  }

  .name {
    display: flex;
    align-items: baseline;
    gap: var(--space-2);
    min-width: 0;
  }

  .name strong {
    font-weight: var(--weight-semibold);
    overflow-wrap: anywhere;
  }

  .columns {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
    gap: var(--space-5) var(--space-10);
    align-items: start;
  }

  h3 {
    margin-bottom: var(--space-3);
    font-size: var(--text-md);
    font-weight: var(--weight-semibold);
  }

  @media (max-width: 900px) {
    .columns {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
