<script lang="ts">
  import { createMutation, createQuery, getQueryClientContext } from '@tanstack/svelte-query';

  import type { Token } from '../../../entities/Auth';
  import type { AdminConfig, AdminConfigId } from '../../../entities/Config';
  import ConfirmRequiredButton from '../../components/ConfirmRequiredButton.svelte';
  import { getServiceContext } from '../../contexts/ServiceContext';
  import Button from '../../design-system/Button.svelte';
  import DataTable from '../../design-system/DataTable.svelte';
  import Icon from '../../design-system/Icon.svelte';
  import Link from '../../design-system/Link.svelte';
  import Notice from '../../design-system/Notice.svelte';
  import PageHeader from '../../design-system/PageHeader.svelte';
  import { errorMessage } from '../../errorMessage';
  import EditConfigPopup from './EditConfigPopup.svelte';

  export let configName: string;
  const queryClient = getQueryClientContext();
  const { configService } = getServiceContext();

  export let token: Token;

  $: query = createQuery({
    queryKey: ['configs', { configName, token }] as const,
    queryFn: ({ queryKey: [, params] }) => {
      if (!params.token) throw new Error();
      return configService.getAdminConfig(params);
    },
    enabled: !!token,
  });

  const mutation = createMutation({
    mutationFn: (configId: AdminConfigId) => {
      if (!token) throw new Error();

      return configService.deleteAdminConfig({ configName, configId, token });
    },
  });

  let editing: AdminConfig | null = null;
  let saved: { config: AdminConfig; matches: boolean } | null = null;

  const onClickEdit = (config: AdminConfig) => {
    saved = null;
    editing = config;
  };

  const pretty = (data: unknown) => JSON.stringify(data, null, 2);

  // ids are per OS: keep the same version range of each OS next to each other
  $: configs = [...($query.data ?? [])].sort((a, b) => b.id - a.id);
</script>

<div class="page">
  <Link variant="plain" href="/config" class="back"
    ><span class="back-icon"><Icon name="chevron-right" size={14} /></span>컨피그 목록</Link
  >

  <PageHeader
    title={configName}
    description="OS와 버전 조건별로 등록된 값입니다. OS마다 항목이 따로 있어 각각 수정하고 삭제합니다."
  />

  {#if $mutation.isError}
    <Notice tone="danger" title="삭제하지 못했습니다">
      {errorMessage($mutation.error) ?? '요청이 실패했습니다.'}
    </Notice>
  {/if}

  {#if saved}
    {#if saved.matches}
      <Notice tone="success" title="저장했습니다">{saved.config.osType} · 조건 ID {saved.config.id}</Notice>
    {:else}
      <Notice tone="warning" title="서버에 저장된 값이 입력한 값과 다릅니다">
        {saved.config.osType} · 조건 ID {saved.config.id}의 값과 버전을 아래 표에서 확인하세요.
      </Notice>
    {/if}
  {/if}

  <div class="board-meta">
    {#if $query.isSuccess}<span class="count">{configs.length}개 조건</span>{/if}
    <span class="legend">수정과 삭제는 되돌릴 수 없습니다</span>
  </div>

  <DataTable
    caption="{configName} 버전 조건별 값"
    columns={5}
    loading={$query.isLoading}
    error={$query.isError ? $query.error : undefined}
    onRetry={() => $query.refetch()}
    empty={$query.isSuccess && configs.length === 0}
    emptyTitle="등록된 조건이 없습니다"
    emptyDescription="이 이름으로 등록된 값이 없습니다."
  >
    <svelte:fragment slot="head">
      <th scope="col" class="col-id">조건 ID</th>
      <th scope="col" class="col-os">OS</th>
      <th scope="col" class="col-range">적용 버전</th>
      <th scope="col">값</th>
      <th scope="col" class="actions col-actions"><span class="visually-hidden">작업</span></th>
    </svelte:fragment>
    {#each configs as adminConfig (adminConfig.id)}
      {@const deleting = $mutation.isPending && $mutation.variables === adminConfig.id}
      <tr class:is-muted={deleting}>
        <td class="id top">{adminConfig.id}</td>
        <td class="top os">{adminConfig.osType}</td>
        <td class="top mono nowrap">
          <span class:open={!adminConfig.minVersion}>{adminConfig.minVersion ?? '처음'}</span>
          <span class="sep">~</span>
          <span class:open={!adminConfig.maxVersion}>{adminConfig.maxVersion ?? '끝'}</span>
        </td>
        <td class="top">
          <pre class="json">{pretty(adminConfig.value)}</pre>
        </td>
        <td class="actions top">
          <Button variant="third" size="sm" disabled={deleting} on:click={() => onClickEdit(adminConfig)}>수정</Button>
          <ConfirmRequiredButton
            variant="danger"
            size="sm"
            loading={deleting}
            confirmTitle="이 항목을 삭제할까요?"
            confirmMessage="{adminConfig.osType} 항목 하나만 삭제됩니다. 되돌릴 수 없습니다."
            confirmLabel="삭제"
            onConfirm={() =>
              $mutation.mutate(adminConfig.id, {
                onSuccess: () => {
                  saved = null;
                  queryClient.invalidateQueries();
                },
              })}
          >
            삭제
            <dl slot="summary" class="summary">
              <dt>컨피그</dt>
              <dd class="mono strong">{configName}</dd>
              <dt>조건 ID</dt>
              <dd class="mono">{adminConfig.id}</dd>
              <dt>OS</dt>
              <dd>{adminConfig.osType}</dd>
              <dt>버전</dt>
              <dd class="mono">{adminConfig.minVersion ?? '처음'} ~ {adminConfig.maxVersion ?? '끝'}</dd>
              <dt>값</dt>
              <dd class="mono clip">{JSON.stringify(adminConfig.value)}</dd>
            </dl>
          </ConfirmRequiredButton>
        </td>
      </tr>
    {/each}
  </DataTable>

  {#if editing}
    <EditConfigPopup
      {token}
      {configName}
      config={editing}
      onClose={() => (editing = null)}
      onSaved={(result) => {
        saved = result;
        editing = null;
      }}
    />
  {/if}
</div>

<style>
  .page {
    display: flex;
    flex-direction: column;
  }

  .page > :global(.notice) {
    margin-top: var(--space-5);
  }

  .page > :global(.notice + .notice) {
    margin-top: var(--space-3);
  }

  .page :global(.back) {
    align-self: flex-start;
    display: inline-flex;
    align-items: center;
    gap: var(--space-1);
    margin-bottom: var(--space-3);
    font-size: var(--text-sm);
    color: var(--color-text-muted);
  }

  .page :global(.back:hover) {
    color: var(--color-text);
  }

  .back-icon {
    display: inline-flex;
    transform: rotate(180deg);
  }

  .page :global(.page-header h1) {
    font-family: var(--font-mono);
    letter-spacing: 0;
    word-break: break-all;
  }

  .col-id {
    width: 96px;
  }

  .col-os {
    width: 96px;
  }

  .os {
    font-weight: var(--weight-semibold);
  }

  .col-range {
    width: 170px;
  }

  .col-actions {
    width: 150px;
  }

  td.top {
    vertical-align: top;
    padding-top: var(--space-4);
    padding-bottom: var(--space-4);
  }

  td.id {
    white-space: normal;
    word-break: break-all;
  }

  .open {
    font-family: var(--font-sans);
    font-weight: var(--weight-regular);
    font-size: var(--text-sm);
    color: var(--color-text-dim);
  }

  .sep {
    margin: 0 var(--space-1);
    color: var(--color-text-dim);
  }

  /* long lines scroll inside the cell instead of widening the board */
  .json {
    width: 320px;
    min-width: 100%;
    box-sizing: border-box;
    margin: 0;
    max-height: 280px;
    overflow: auto;
    padding: var(--space-3);
    background: var(--color-panel-2);
    border: 1px solid var(--color-line-2);
    border-radius: var(--radius-md);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    line-height: 1.6;
    color: var(--color-text);
    white-space: pre;
    tab-size: 2;
  }

  .summary {
    display: grid;
    grid-template-columns: max-content 1fr;
    gap: var(--space-2) var(--space-4);
    margin: 0;
  }

  .summary dt {
    font-size: var(--text-2xs);
    font-weight: var(--weight-semibold);
    letter-spacing: var(--tracking-label);
    text-transform: uppercase;
    color: var(--color-text-dim);
    padding-top: 2px;
  }

  .summary dd {
    margin: 0;
    font-size: var(--text-sm);
    word-break: break-all;
  }

  .summary dd.clip {
    max-height: 120px;
    overflow: auto;
  }

  .summary dd.strong {
    font-weight: var(--weight-semibold);
  }
</style>
