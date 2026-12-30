<script lang="ts">
  import { createMutation, createQuery, getQueryClientContext } from '@tanstack/svelte-query';

  import type { Token } from '../../../entities/Auth';
  import type { AdminConfig, AdminConfigId } from '../../../entities/Config';
  import ConfirmRequiredButton from '../../components/ConfirmRequiredButton.svelte';
  import { getServiceContext } from '../../contexts/ServiceContext';
  import Button from '../../design-system/Button.svelte';
  import DataTable from '../../design-system/DataTable.svelte';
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

  const range = (c: AdminConfig) => `${c.minVersion ?? '처음'} ~ ${c.maxVersion ?? '끝'}`;

  // ids are per OS: keep the same version range of each OS next to each other
  $: configs = [...($query.data ?? [])].sort((a, b) => b.id - a.id);
</script>

<div class="page">
  <p class="parent"><Link href="/config">컨피그</Link></p>

  <PageHeader title={configName} />

  {#if $mutation.isError}
    <Notice tone="danger" title="삭제하지 못했습니다">
      {errorMessage($mutation.error) ?? '요청이 실패했습니다.'}
    </Notice>
  {/if}

  {#if saved}
    {#if saved.matches}
      <Notice tone="success" title="저장했습니다">{saved.config.osType}, 조건 ID {saved.config.id}</Notice>
    {:else}
      <Notice tone="warning" title="서버에 저장된 값이 입력한 값과 다릅니다">
        {saved.config.osType}, 조건 ID {saved.config.id}의 값과 버전을 아래 표에서 확인하세요.
      </Notice>
    {/if}
  {/if}

  <DataTable
    caption="{configName} 버전 조건별 값"
    columns={5}
    loading={$query.isLoading}
    error={$query.isError ? $query.error : undefined}
    onRetry={() => $query.refetch()}
    empty={$query.isSuccess && configs.length === 0}
    emptyText="등록된 조건이 없습니다."
  >
    <svelte:fragment slot="head">
      <th scope="col">조건 ID</th>
      <th scope="col">OS</th>
      <th scope="col">적용 버전</th>
      <th scope="col" class="col-value">값</th>
      <th scope="col" class="actions"><span class="visually-hidden">작업</span></th>
    </svelte:fragment>
    {#each configs as adminConfig (adminConfig.id)}
      {@const deleting = $mutation.isPending && $mutation.variables === adminConfig.id}
      <tr>
        <td class="muted">{adminConfig.id}</td>
        <td>{adminConfig.osType}</td>
        <td class="nowrap">{range(adminConfig)}</td>
        <td>
          <pre class="json">{pretty(adminConfig.value)}</pre>
        </td>
        <td class="actions">
          <Button variant="ghost" type="button" disabled={deleting} on:click={() => onClickEdit(adminConfig)}>
            수정
          </Button>
          <ConfirmRequiredButton
            variant="danger"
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
            <dl slot="summary" class="kv">
              <dt>컨피그</dt>
              <dd>{configName}</dd>
              <dt>조건 ID</dt>
              <dd class="tnum">{adminConfig.id}</dd>
              <dt>OS</dt>
              <dd>{adminConfig.osType}</dd>
              <dt>버전</dt>
              <dd class="tnum">{range(adminConfig)}</dd>
              <dt>값</dt>
              <dd class="clip">{JSON.stringify(adminConfig.value)}</dd>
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
  .parent {
    font-size: var(--text-sm);
  }

  .col-value {
    width: 100%;
  }

  /* 긴 줄이 표를 넓히지 않고 칸 안에서 가로로 스크롤되게 한다 */
  .json {
    width: 320px;
    min-width: 100%;
    max-height: 280px;
    overflow: auto;
    margin: 0;
    padding: var(--space-3);
    background: var(--color-bg-subtle);
    border-radius: var(--radius);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    tab-size: 2;
  }

  .clip {
    max-height: 120px;
    overflow: auto;
    font-family: var(--font-mono);
    font-size: var(--text-xs);
  }
</style>
