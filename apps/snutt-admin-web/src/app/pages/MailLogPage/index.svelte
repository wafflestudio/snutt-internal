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
  import { getServiceContext } from '../../contexts/ServiceContext';
  import Button from '../../design-system/Button.svelte';
  import DataTable from '../../design-system/DataTable.svelte';
  import FilterBar from '../../design-system/FilterBar.svelte';
  import Input from '../../design-system/Input.svelte';
  import PageHeader from '../../design-system/PageHeader.svelte';
  import Select from '../../design-system/Select.svelte';
  import Status from '../../design-system/Status.svelte';

  export let token: Token;

  const { userService } = getServiceContext();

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

  const STATUS_TONE: Record<MailLogStatus, 'default' | 'muted' | 'warning' | 'danger'> = {
    SENT: 'default',
    FAILED: 'danger',
    THROTTLED: 'warning',
    PENDING: 'muted',
    SUPPRESSED: 'muted',
    NO_ACCOUNT: 'muted',
    NO_EMAIL: 'muted',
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
  <PageHeader title="메일 발송 기록" />

  <FilterBar
    label="메일 발송 기록 조회"
    hint={searchBy === 'email'
      ? '최근 30일 기록만 나옵니다.'
      : '최근 30일 기록만 나옵니다. 아이디로는 비밀번호 재설정 요청만 찾을 수 있습니다.'}
    loading={$mutation.isPending}
    disabled={!isValid}
    on:submit={onSubmit}
  >
    <Select
      label="검색 기준"
      width="120px"
      bind:value={searchBy}
      values={[
        { value: 'email', label: '이메일' },
        { value: 'localId', label: '아이디' },
      ]}
    />
    <Input
      required
      label={searchBy === 'email' ? '이메일' : '아이디'}
      width="320px"
      bind:value={keyword}
      placeholder={searchBy === 'email' ? 'example@snu.ac.kr' : 'snuttuser'}
      autocomplete="off"
      spellcheck="false"
    />
  </FilterBar>

  {#if !$mutation.isIdle}
    {#if logs.length > 0}
      <p class="total muted">{logs.length}건{failedCount > 0 ? `, 실패 ${failedCount}건` : ''}</p>
    {/if}

    <DataTable
      caption="메일 발송 기록"
      columns={COLUMNS}
      loading={$mutation.isPending}
      error={$mutation.isError ? $mutation.error ?? '알 수 없는 오류' : undefined}
      onRetry={lastQuery ? onRetry : undefined}
      empty={logs.length === 0}
      emptyText="최근 30일 기록이 없습니다. 대소문자와 오타를 확인하세요."
    >
      <svelte:fragment slot="head">
        <th scope="col">요청 시각</th>
        <th scope="col">종류</th>
        <th scope="col">결과</th>
        <th scope="col">이메일</th>
        <th scope="col">요청 아이디</th>
        <th scope="col">제목</th>
        <th scope="col" class="actions">내용</th>
      </svelte:fragment>

      {#each logs as log (log.id)}
        {@const open = openLogId === log.id}
        <tr>
          <td class="nowrap">{formatDay(log.createdAt)} {formatTime(log.createdAt)}</td>
          <td class="nowrap">{MAIL_LOG_TYPE_LABEL[log.type]}</td>
          <td><Status tone={STATUS_TONE[log.status]}>{MAIL_LOG_STATUS_LABEL[log.status]}</Status></td>
          <td>
            {log.email ?? '-'}
            {#if log.errorMessage}
              <span class="error-summary" title={log.errorMessage}>{log.errorMessage}</span>
            {/if}
          </td>
          <td>{log.requestedLocalId ?? '-'}</td>
          <td>{log.subject ?? '-'}</td>
          <td class="actions">
            {#if hasDetail(log)}
              <Button
                variant="ghost"
                type="button"
                aria-expanded={open}
                aria-controls="mail-log-detail-{log.id}"
                on:click={() => toggleLog(log.id)}
              >
                {open ? '닫기' : '보기'}
              </Button>
            {:else}
              <span class="muted">-</span>
            {/if}
          </td>
        </tr>
        {#if open}
          <tr id="mail-log-detail-{log.id}">
            <td colspan={COLUMNS}>
              <div class="detail">
                {#if log.errorMessage}
                  <div class="field">
                    <span class="field-label">에러 메시지</span>
                    <pre>{log.errorMessage}</pre>
                  </div>
                {/if}
                {#if log.body}
                  <div class="field">
                    <span class="field-label">메일 본문</span>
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
  .total {
    margin-bottom: var(--space-2);
    font-size: var(--text-sm);
  }

  .error-summary {
    display: -webkit-box;
    max-width: 280px;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    overflow-wrap: anywhere;
    font-size: var(--text-xs);
    color: var(--color-danger-ink);
  }

  .detail {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
    padding: var(--space-2) 0;
  }

  pre {
    margin: 0;
    padding: var(--space-3);
    border-radius: var(--radius);
    background: var(--color-bg-subtle);
    font-family: var(--font-sans);
    font-size: var(--text-xs);
    white-space: pre-wrap;
    word-break: break-all;
  }

  /* 메일 HTML은 흰 바탕을 전제로 작성되므로 본문 캔버스만 흰색으로 둔다 */
  iframe {
    width: 100%;
    height: 360px;
    border: 1px solid var(--color-line);
    border-radius: var(--radius);
    background: white;
  }
</style>
