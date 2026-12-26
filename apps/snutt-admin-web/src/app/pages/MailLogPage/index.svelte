<script lang="ts">
  import { createMutation } from '@tanstack/svelte-query';

  import type { Token } from '../../../entities/Auth';
  import {
    type AdminMailLog,
    MAIL_LOG_STATUS_LABEL,
    MAIL_LOG_TYPE_LABEL,
    type MailLogQuery,
    type MailLogStatus,
  } from '../../../entities/MailLog';
  import { getEnvironmentContext } from '../../contexts/EnvironmentContext';
  import { getServiceContext } from '../../contexts/ServiceContext';
  import Button from '../../design-system/Button.svelte';
  import DataTable from '../../design-system/DataTable.svelte';
  import EmptyState from '../../design-system/EmptyState.svelte';
  import FilterBar from '../../design-system/FilterBar.svelte';
  import Input from '../../design-system/Input.svelte';
  import Notice from '../../design-system/Notice.svelte';
  import PageHeader from '../../design-system/PageHeader.svelte';
  import Segment from '../../design-system/Segment.svelte';
  import Select from '../../design-system/Select.svelte';
  import StatusCell from '../../design-system/StatusCell.svelte';

  export let token: Token;

  const { userService } = getServiceContext();
  const { APP_ENV } = getEnvironmentContext();

  const COLUMNS = 7;

  let searchBy: 'email' | 'localId' = 'email';
  let keyword = '';
  let openLogId: string | null = null;
  let lastQuery: MailLogQuery | null = null;

  const mutation = createMutation({
    mutationFn: (query: MailLogQuery) => userService.searchMailLogs({ query, token }),
  });

  $: isValid = keyword.trim().length > 0 && !$mutation.isPending;

  const onSubmit = () => {
    if (!isValid) return;
    openLogId = null;
    lastQuery = searchBy === 'email' ? { email: keyword } : { localId: keyword };
    $mutation.mutate(lastQuery);
  };

  const onRetry = () => {
    if (lastQuery) $mutation.mutate(lastQuery);
  };

  const toggleLog = (logId: string) => {
    openLogId = openLogId === logId ? null : logId;
  };

  type CellVariant = 'ok' | 'hold' | 'warn' | 'mute';

  const STATUS_VARIANT: Record<MailLogStatus, CellVariant> = {
    SENT: 'ok',
    FAILED: 'hold',
    THROTTLED: 'warn',
    PENDING: 'mute',
    SUPPRESSED: 'mute',
    NO_ACCOUNT: 'mute',
    NO_EMAIL: 'mute',
  };

  const pad = (n: number) => String(n).padStart(2, '0');
  const formatTime = (epochMillis: number) => {
    const d = new Date(epochMillis);
    return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  };
  const formatDay = (epochMillis: number) => {
    const d = new Date(epochMillis);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  };

  const hasDetail = (log: AdminMailLog) => !!(log.body || log.errorMessage);

  // 화면 표시용: 최신 요청이 위로 오도록 정렬만 한다 (원본 데이터는 그대로)
  $: logs = $mutation.data ? [...$mutation.data].sort((a, b) => b.createdAt - a.createdAt) : [];
  $: failedCount = logs.filter((log) => log.status === 'FAILED').length;
</script>

<div class="page">
  <PageHeader
    title="메일 발송 기록"
    description="이메일 인증·비밀번호 재설정·아이디 찾기 메일의 발송 결과를 조회합니다."
  />

  {#if APP_ENV === 'prod'}
    <Notice class="prod-notice" tone="info" title="운영 환경에서는 아직 지원하지 않습니다">
      운영 서버에 메일 발송 기록 API가 아직 없습니다. dev 환경에서 조회하세요.
    </Notice>
  {:else}
    <FilterBar
      class="filter"
      label="메일 발송 기록 조회"
      loading={$mutation.isPending}
      disabled={!isValid}
      on:submit={onSubmit}
    >
      <Segment width="190px">
        <Select
          label="검색 기준"
          bind:value={searchBy}
          values={[
            { value: 'email', label: '이메일' },
            { value: 'localId', label: '아이디' },
          ]}
        />
      </Segment>
      <Segment grow>
        <Input
          required
          label={searchBy === 'email' ? '이메일' : '아이디'}
          bind:value={keyword}
          mono={searchBy === 'localId'}
          placeholder={searchBy === 'email' ? 'example@snu.ac.kr' : 'snuttuser'}
          autocomplete="off"
          spellcheck="false"
        />
      </Segment>
      <Segment label="기간" width="200px">최근 30일</Segment>
    </FilterBar>

    {#if searchBy === 'localId'}
      <p class="scope-note">아이디 검색은 아이디로 비밀번호 재설정을 요청한 기록만 찾습니다.</p>
    {/if}

    <div class="board-meta">
      {#if $mutation.data && !$mutation.isPending}
        <span class="count">{logs.length}건</span>
      {/if}
      <span class="legend">
        최신순 · <b>실패</b> 행은 강조됩니다
        {#if failedCount > 0 && !$mutation.isPending}<span>· 실패 {failedCount}건</span>{/if}
      </span>
    </div>

    <DataTable
      caption="메일 발송 기록"
      columns={COLUMNS}
      loading={$mutation.isPending}
      error={$mutation.isError ? $mutation.error ?? '알 수 없는 오류' : undefined}
      onRetry={lastQuery ? onRetry : undefined}
      empty={!$mutation.isPending && !$mutation.isError && logs.length === 0}
    >
      <svelte:fragment slot="head">
        <th scope="col" class="col-time">요청 시각</th>
        <th scope="col" class="col-type">종류</th>
        <th scope="col" class="col-status">결과</th>
        <th scope="col">이메일</th>
        <th scope="col" class="col-id">요청 아이디</th>
        <th scope="col">제목</th>
        <th scope="col" class="actions col-detail">내용</th>
      </svelte:fragment>

      <svelte:fragment slot="empty">
        {#if $mutation.data}
          <EmptyState
            title="최근 30일간 기록이 없습니다"
            description="이메일 대소문자와 오타를 확인하세요. 아이디 검색이라면 이메일 기준으로도 조회해 보세요."
          />
        {:else}
          <EmptyState
            icon="search"
            title="이메일 또는 아이디로 조회하세요"
            description="최근 30일간의 이메일 인증·비밀번호 재설정·아이디 찾기 요청 기록이 최신순으로 표시됩니다."
          />
        {/if}
      </svelte:fragment>

      {#each logs as log (log.id)}
        {@const open = openLogId === log.id}
        <tr class:is-held={log.status === 'FAILED'} class:is-muted={log.status === 'PENDING'}>
          <td class="t">
            {formatTime(log.createdAt)}<small>{formatDay(log.createdAt)}</small>
          </td>
          <td class="nowrap">{MAIL_LOG_TYPE_LABEL[log.type]}</td>
          <td>
            <StatusCell variant={STATUS_VARIANT[log.status]}>{MAIL_LOG_STATUS_LABEL[log.status]}</StatusCell>
          </td>
          <td class="mail">
            <span class="addr">{log.email ?? '-'}</span>
            {#if log.errorMessage}
              <span class="cell-error clamp" title={log.errorMessage}>{log.errorMessage}</span>
            {/if}
          </td>
          <td class="id">{log.requestedLocalId ?? '-'}</td>
          <td class="subject">{log.subject ?? '-'}</td>
          <td class="actions">
            {#if hasDetail(log)}
              <Button
                variant="ghost"
                size="sm"
                type="button"
                aria-expanded={open}
                aria-controls="mail-log-detail-{log.id}"
                on:click={() => toggleLog(log.id)}
              >
                {open ? '닫기' : '본문 보기'}
              </Button>
            {:else}
              <span class="dim">-</span>
            {/if}
          </td>
        </tr>
        {#if open}
          <tr class="detail-row" id="mail-log-detail-{log.id}">
            <td colspan={COLUMNS}>
              <div class="detail">
                {#if log.errorMessage}
                  <div class="detail-block">
                    <span class="label">에러 메시지</span>
                    <pre class="error-text">{log.errorMessage}</pre>
                  </div>
                {/if}
                {#if log.body}
                  <div class="detail-block">
                    <span class="label">메일 본문</span>
                    <iframe
                      title="메일 본문: {log.subject ?? MAIL_LOG_TYPE_LABEL[log.type]}"
                      sandbox=""
                      srcdoc={log.body}
                    />
                  </div>
                {/if}
              </div>
            </td>
          </tr>
        {/if}
      {/each}
    </DataTable>
  {/if}
</div>

<style>
  .page {
    display: flex;
    flex-direction: column;
  }

  .page :global(.filter),
  .page :global(.prod-notice) {
    margin-top: var(--space-5);
  }

  .scope-note {
    margin-top: var(--space-2);
    font-size: var(--text-xs);
    color: var(--color-text-dim);
  }

  .col-time {
    width: 150px;
  }

  .col-type {
    width: 136px;
  }

  .col-status {
    width: 128px;
  }

  .col-id {
    width: 150px;
  }

  .col-detail {
    width: 112px;
  }

  td.mail {
    max-width: 280px;
  }

  .addr {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--color-text-muted);
  }

  .clamp {
    display: -webkit-box;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    word-break: break-word;
  }

  td.subject {
    min-width: 180px;
  }

  .detail-row td {
    height: auto;
    padding: var(--space-4) var(--space-4) var(--space-5);
    background: var(--color-panel-2);
  }

  .detail {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .detail-block {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  .error-text {
    margin: 0;
    padding: var(--space-3);
    border: 1px solid var(--color-attention);
    border-radius: var(--radius-md);
    background: var(--color-attention-bg);
    color: var(--color-attention-ink);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    white-space: pre-wrap;
    word-break: break-all;
  }

  /* 메일 HTML은 흰 바탕을 전제로 작성되므로 본문 캔버스만 흰색으로 둔다 */
  iframe {
    width: 100%;
    height: 360px;
    border: 1px solid var(--color-line);
    border-radius: var(--radius-md);
    background: white;
  }
</style>
