<script lang="ts">
  import { createMutation } from '@tanstack/svelte-query';

  import type { Token } from '../../../entities/Auth';
  import { AUTH_PROVIDER_LABEL } from '../../../entities/User';
  import { getServiceContext } from '../../contexts/ServiceContext';
  import Button from '../../design-system/Button.svelte';
  import DataTable from '../../design-system/DataTable.svelte';
  import FilterBar from '../../design-system/FilterBar.svelte';
  import Input from '../../design-system/Input.svelte';
  import PageHeader from '../../design-system/PageHeader.svelte';
  import Status from '../../design-system/Status.svelte';

  export let token: Token;

  const { userService } = getServiceContext();

  const COLUMNS = 8;

  let email = '';
  let lastEmail: string | null = null;

  const mutation = createMutation({
    mutationFn: (req: { email: string }) => userService.searchUsersByEmail({ email: req.email, token }),
  });

  $: isValid = email.trim().length > 0 && !$mutation.isPending;

  const onSubmit = () => {
    if (!isValid) return;
    openSocialId = null;
    lastEmail = email;
    $mutation.mutate({ email });
  };

  const onRetry = () => {
    if (lastEmail !== null) $mutation.mutate({ email: lastEmail });
  };

  let openSocialId: string | null = null;
  let popupTop = 0;
  let popupLeft = 0;
  let popupFlip = false;

  const toggleSocial = (e: MouseEvent, userId: string) => {
    e.stopPropagation();
    if (openSocialId === userId) {
      openSocialId = null;
      return;
    }
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    popupFlip = window.innerHeight - rect.bottom < 180;
    popupTop = popupFlip ? rect.top - 4 : rect.bottom + 4;
    popupLeft = Math.min(rect.left, window.innerWidth - 300);
    openSocialId = userId;
  };

  const closePopup = () => {
    openSocialId = null;
  };

  const onKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && openSocialId) closePopup();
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

<svelte:body on:click={closePopup} />
<svelte:window on:keydown={onKeydown} on:resize={closePopup} on:scroll|capture={closePopup} />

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
    {#if users.length > 0}
      <p class="total muted">{users.length}명</p>
    {/if}

    <DataTable
      caption="유저 검색 결과"
      columns={COLUMNS}
      loading={$mutation.isPending}
      error={$mutation.isError ? $mutation.error ?? '알 수 없는 오류' : undefined}
      onRetry={lastEmail !== null ? onRetry : undefined}
      empty={users.length === 0}
      emptyText="일치하는 유저가 없습니다. 소셜 로그인 유저는 소셜 계정 이메일과 다를 수 있습니다."
    >
      <svelte:fragment slot="head">
        <th scope="col">닉네임</th>
        <th scope="col">이메일</th>
        <th scope="col">아이디</th>
        <th scope="col">로그인 수단</th>
        <th scope="col">소셜 계정</th>
        <th scope="col">상태</th>
        <th scope="col">가입일</th>
        <th scope="col">최근 로그인</th>
      </svelte:fragment>

      {#each users as user (user.id)}
        {@const lastLogin = toDate(user.lastLoginTimestamp)}
        {@const regDate = toDate(user.regDate)}
        <tr>
          <td>
            {user.nickname}
            <span class="user-id muted">{user.id}</span>
          </td>
          <td>
            {user.email ?? '-'}
            {#if user.isEmailVerified === false}
              <Status tone="warning">미인증</Status>
            {:else if user.isEmailVerified}
              <Status tone="muted">인증</Status>
            {/if}
          </td>
          <td>{user.localId ?? '-'}</td>
          <td>{user.authProviders.map((p) => AUTH_PROVIDER_LABEL[p]).join(', ') || '-'}</td>
          <td class="nowrap">
            <Button
              variant="ghost"
              type="button"
              aria-expanded={openSocialId === user.id}
              on:click={(e) => toggleSocial(e, user.id)}
            >
              보기
            </Button>
          </td>
          <td class="nowrap">
            <Status tone={user.active ? 'default' : 'muted'}>
              {user.active ? '활성' : '비활성'}{user.isAdmin ? ', 관리자' : ''}
            </Status>
          </td>
          <td class="nowrap">{regDate ? formatDay(regDate) : user.regDate}</td>
          <td class="nowrap">{lastLogin ? `${formatDay(lastLogin)} ${formatTime(lastLogin)}` : '-'}</td>
        </tr>
      {/each}
    </DataTable>
  {/if}
</div>

{#if openSocialId}
  {@const user = $mutation.data?.find((u) => u.id === openSocialId)}
  {#if user}
    <!-- 바깥 클릭 닫기(svelte:body)에서 팝업 내부 클릭을 제외하기 위한 래퍼 -->
    <div
      class="social-popup"
      role="presentation"
      class:flip={popupFlip}
      style="top:{popupTop}px;left:{popupLeft}px"
      on:click|stopPropagation
    >
      <dl class="kv" aria-label="{user.nickname}의 소셜 계정">
        <dt>구글</dt>
        <dd>{user.socialAccounts.googleEmail ?? '-'}</dd>
        <dt>카카오</dt>
        <dd>{user.socialAccounts.kakaoEmail ?? '-'}</dd>
        <dt>애플</dt>
        <dd>{user.socialAccounts.appleEmail ?? '-'}</dd>
        <dt>페이스북</dt>
        <dd>{user.socialAccounts.facebookName ?? '-'}</dd>
      </dl>
    </div>
  {/if}
{/if}

<style>
  .total {
    margin-bottom: var(--space-2);
    font-size: var(--text-sm);
  }

  .user-id {
    display: block;
    font-size: var(--text-xs);
  }

  .social-popup {
    position: fixed;
    z-index: var(--z-index-popup);
    min-width: 260px;
    max-width: 320px;
    padding: var(--space-3) var(--space-4);
    background: var(--color-bg);
    border: 1px solid var(--color-line);
    border-radius: var(--radius);
    box-shadow: var(--shadow-pop);
  }

  .social-popup.flip {
    transform: translateY(-100%);
  }
</style>
