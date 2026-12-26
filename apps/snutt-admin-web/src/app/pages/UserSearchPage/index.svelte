<script lang="ts">
  import { createMutation } from '@tanstack/svelte-query';

  import type { Token } from '../../../entities/Auth';
  import { AUTH_PROVIDER_LABEL } from '../../../entities/User';
  import { getServiceContext } from '../../contexts/ServiceContext';
  import Badge from '../../design-system/Badge.svelte';
  import Button from '../../design-system/Button.svelte';
  import DataTable from '../../design-system/DataTable.svelte';
  import EmptyState from '../../design-system/EmptyState.svelte';
  import FilterBar from '../../design-system/FilterBar.svelte';
  import Input from '../../design-system/Input.svelte';
  import PageHeader from '../../design-system/PageHeader.svelte';
  import Segment from '../../design-system/Segment.svelte';
  import StatusCell from '../../design-system/StatusCell.svelte';

  export let token: Token;

  const { userService } = getServiceContext();

  const COLUMNS = 7;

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
  $: inactiveCount = users.filter((u) => !u.active).length;
</script>

<svelte:body on:click={closePopup} />
<svelte:window on:keydown={onKeydown} on:resize={closePopup} />

<div class="page">
  <PageHeader
    title="유저 검색"
    description="이메일로 유저 계정을 찾아 인증·로그인 수단·소셜 계정 연결 상태를 확인합니다."
  />

  <FilterBar class="filter" label="유저 검색" loading={$mutation.isPending} disabled={!isValid} on:submit={onSubmit}>
    <Segment label="검색 기준" width="150px">이메일</Segment>
    <Segment grow>
      <Input
        required
        label="이메일"
        bind:value={email}
        placeholder="example@snu.ac.kr"
        autocomplete="off"
        spellcheck="false"
      />
    </Segment>
    <Segment label="일치 방식" width="230px">대소문자까지 정확히</Segment>
    <Segment label="범위" width="190px">비활성 유저 포함</Segment>
  </FilterBar>

  <div class="board-meta">
    {#if $mutation.data && !$mutation.isPending}
      <span class="count">{users.length}명</span>
    {/if}
    <span class="legend">
      비활성 유저는 흐리게 표시됩니다
      {#if inactiveCount > 0 && !$mutation.isPending}<span>· 비활성 {inactiveCount}명</span>{/if}
    </span>
  </div>

  <DataTable
    caption="유저 검색 결과"
    columns={COLUMNS}
    loading={$mutation.isPending}
    error={$mutation.isError ? $mutation.error ?? '알 수 없는 오류' : undefined}
    onRetry={lastEmail !== null ? onRetry : undefined}
    empty={!$mutation.isPending && !$mutation.isError && users.length === 0}
  >
    <svelte:fragment slot="head">
      <th scope="col" class="col-time">최근 로그인</th>
      <th scope="col">유저</th>
      <th scope="col">이메일</th>
      <th scope="col" class="col-local">아이디</th>
      <th scope="col">로그인 수단</th>
      <th scope="col" class="col-status">상태</th>
      <th scope="col" class="col-reg">가입일</th>
    </svelte:fragment>

    <svelte:fragment slot="empty">
      {#if $mutation.data}
        <EmptyState
          title="일치하는 유저가 없습니다"
          description="이메일은 대소문자까지 정확히 일치해야 합니다. 소셜 로그인 유저라면 소셜 계정 이메일과 다를 수 있습니다."
        />
      {:else}
        <EmptyState
          icon="search"
          title="이메일로 유저를 검색하세요"
          description="대소문자까지 정확히 일치하는 계정을 찾습니다. 비활성 유저도 결과에 포함됩니다."
        />
      {/if}
    </svelte:fragment>

    {#each users as user (user.id)}
      {@const lastLogin = toDate(user.lastLoginTimestamp)}
      {@const regDate = toDate(user.regDate)}
      <tr class:is-muted={!user.active}>
        <td class="t">
          {#if lastLogin}
            {formatTime(lastLogin)}<small>{formatDay(lastLogin)}</small>
          {:else}
            <span class="dim">-</span>
          {/if}
        </td>
        <td class="user">
          <span class="nickname">{user.nickname}</span>
          <span class="mono uid">{user.id}</span>
        </td>
        <td class="mail">
          <span class="addr">{user.email ?? '-'}</span>
          {#if user.isEmailVerified != null}
            <StatusCell compact variant={user.isEmailVerified ? 'ok' : 'warn'}>
              {user.isEmailVerified ? '인증' : '미인증'}
            </StatusCell>
          {/if}
        </td>
        <td class="id">{user.localId ?? '-'}</td>
        <td class="providers">
          <span class="provider-list">
            {#if user.authProviders.length === 0}
              <span class="dim">없음</span>
            {:else}
              {user.authProviders.map((p) => AUTH_PROVIDER_LABEL[p]).join(', ')}
            {/if}
          </span>
          <Button
            variant="ghost"
            size="sm"
            type="button"
            aria-expanded={openSocialId === user.id}
            on:click={(e) => toggleSocial(e, user.id)}
          >
            소셜 계정
          </Button>
        </td>
        <td>
          <span class="status">
            <StatusCell compact variant={user.active ? 'ok' : 'mute'}>{user.active ? '활성' : '비활성'}</StatusCell>
            {#if user.isAdmin}<Badge>관리자</Badge>{/if}
          </span>
        </td>
        <td class="nowrap muted tnum">{regDate ? formatDay(regDate) : user.regDate}</td>
      </tr>
    {/each}
  </DataTable>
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
      <p class="label">소셜 계정 · {user.nickname}</p>
      <dl class="social-list" aria-label="{user.nickname}의 소셜 계정">
        <dt>구글</dt>
        <dd class:dim={!user.socialAccounts.googleEmail}>{user.socialAccounts.googleEmail ?? '연결 안 됨'}</dd>
        <dt>카카오</dt>
        <dd class:dim={!user.socialAccounts.kakaoEmail}>{user.socialAccounts.kakaoEmail ?? '연결 안 됨'}</dd>
        <dt>애플</dt>
        <dd class:dim={!user.socialAccounts.appleEmail}>{user.socialAccounts.appleEmail ?? '연결 안 됨'}</dd>
        <dt>페이스북</dt>
        <dd class:dim={!user.socialAccounts.facebookName}>{user.socialAccounts.facebookName ?? '연결 안 됨'}</dd>
      </dl>
    </div>
  {/if}
{/if}

<style>
  .page {
    display: flex;
    flex-direction: column;
  }

  .page :global(.filter) {
    margin-top: var(--space-5);
  }

  .col-time {
    width: 140px;
  }

  .col-local {
    width: 140px;
  }

  .col-status {
    width: 150px;
  }

  .col-reg {
    width: 120px;
  }

  tr.is-muted td,
  tr.is-muted .addr {
    color: var(--color-text-dim);
  }

  td.user {
    min-width: 180px;
  }

  .nickname {
    display: block;
    font-weight: var(--weight-semibold);
  }

  .uid {
    display: block;
    margin-top: 2px;
    font-size: var(--text-2xs);
    color: var(--color-text-dim);
  }

  td.mail {
    max-width: 260px;
  }

  .addr {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--color-text-muted);
  }

  td.mail :global(.cell) {
    margin-top: 4px;
  }

  td.providers {
    min-width: 170px;
  }

  .provider-list {
    display: block;
    margin-bottom: 2px;
  }

  td.providers :global(.btn) {
    margin-left: calc(-1 * var(--space-2));
  }

  .status {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
  }

  .social-popup {
    position: fixed;
    z-index: var(--z-index-popup);
    min-width: 260px;
    max-width: 320px;
    padding: var(--space-3) var(--space-4);
    background: var(--color-panel);
    border: 1px solid var(--color-line-strong);
    border-radius: var(--radius-md);
    box-shadow: 0 8px 24px rgb(0 0 0 / 0.28);
  }

  .social-popup.flip {
    transform: translateY(-100%);
  }

  .social-list {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: var(--space-2) var(--space-4);
    margin: var(--space-3) 0 0;
    font-size: var(--text-sm);
  }

  .social-list dt {
    color: var(--color-text-dim);
  }

  .social-list dd {
    margin: 0;
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--color-text);
  }

  .social-list dd.dim {
    color: var(--color-text-dim);
  }
</style>
