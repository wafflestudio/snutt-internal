<script lang="ts">
  import { createQuery, useQueryClient } from '@tanstack/svelte-query';

  import type { Token } from '../../../entities/Auth';
  import ConfirmRequiredButton from '../../components/ConfirmRequiredButton.svelte';
  import { getServiceContext } from '../../contexts/ServiceContext';
  import Button from '../../design-system/Button.svelte';
  import DataTable from '../../design-system/DataTable.svelte';
  import PageHeader from '../../design-system/PageHeader.svelte';
  import StatusCell from '../../design-system/StatusCell.svelte';
  import CreateDailyClassTypePopup from './CreateDailyClassTypePopup/index.svelte';

  export let token: Token;

  const { diaryService } = getServiceContext();
  const queryClient = useQueryClient();

  let isCreateQuestionOpen = false;

  $: dailyClassTypesQuery = createQuery({
    queryKey: ['diaryService', 'getDailyClassTypes', token],
    queryFn: () =>
      diaryService
        .getDailyClassTypes(token)
        .then((dailyClassTypes) => dailyClassTypes.sort((first) => (first.active === false ? 1 : -1))),
  });

  const onClickDelete = async (name: string) => {
    try {
      await diaryService.deleteDailyClassType(name, token);
      queryClient.invalidateQueries({ queryKey: ['diaryService'] });
    } catch (err) {}
  };

  $: types = $dailyClassTypesQuery.data ?? [];
  $: activeCount = types.filter((t) => t.active).length;
</script>

<div class="page">
  <PageHeader title="Daily Class Type" description="강의일기장 질문의 대상으로 지정하는 수업 유형입니다.">
    <svelte:fragment slot="actions">
      <Button on:click={() => (isCreateQuestionOpen = true)}>유형 추가</Button>
    </svelte:fragment>
  </PageHeader>

  <div class="board-meta">
    {#if $dailyClassTypesQuery.isSuccess}
      <span class="count">{types.length}개 유형</span>
      <span class="legend"
        >활성 {activeCount} · 비활성 {types.length - activeCount} · 제거는 활성 유형만 가능합니다</span
      >
    {/if}
  </div>

  <DataTable
    caption="Daily Class Type 목록"
    columns={4}
    loading={$dailyClassTypesQuery.isLoading}
    error={$dailyClassTypesQuery.error}
    onRetry={() => $dailyClassTypesQuery.refetch()}
    empty={$dailyClassTypesQuery.isSuccess && types.length === 0}
    emptyTitle="등록된 수업 유형이 없습니다"
    emptyDescription="‘유형 추가’로 만들면 강의일기장 질문의 대상으로 고를 수 있습니다."
  >
    <svelte:fragment slot="head">
      <th scope="col" class="col-status">상태</th>
      <th scope="col">이름</th>
      <th scope="col">ID</th>
      <th scope="col" class="actions">작업</th>
    </svelte:fragment>
    {#each types as dailyClassType (dailyClassType.id)}
      <tr class:is-muted={!dailyClassType.active}>
        <td>
          {#if dailyClassType.active}
            <StatusCell variant="ok">활성</StatusCell>
          {:else}
            <StatusCell variant="mute">비활성</StatusCell>
          {/if}
        </td>
        <td class="name" class:inactive={!dailyClassType.active}>{dailyClassType.name}</td>
        <td class="id">{dailyClassType.id}</td>
        <td class="actions">
          {#if dailyClassType.active == true}
            <ConfirmRequiredButton
              size="sm"
              variant="danger"
              confirmTitle="이 수업 유형을 제거할까요?"
              confirmMessage="이 작업은 되돌릴 수 없습니다."
              confirmLabel="유형 제거"
              onConfirm={() => onClickDelete(dailyClassType.name)}
            >
              제거
              <dl slot="summary" class="target">
                <dt>이름</dt>
                <dd>{dailyClassType.name}</dd>
                <dt>ID</dt>
                <dd class="tnum">{dailyClassType.id}</dd>
              </dl>
            </ConfirmRequiredButton>
          {/if}
        </td>
      </tr>
    {/each}
  </DataTable>

  {#if isCreateQuestionOpen}
    <CreateDailyClassTypePopup {token} onClose={() => (isCreateQuestionOpen = false)} />
  {/if}
</div>

<style>
  .col-status {
    width: 120px;
  }

  td.name {
    font-size: var(--text-lg);
    font-weight: var(--weight-semibold);
  }

  td.name.inactive {
    color: var(--color-text-muted);
    font-weight: var(--weight-medium);
  }

  .target {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: var(--space-1) var(--space-3);
    margin: 0;
  }

  dt {
    font-size: var(--text-2xs);
    font-weight: var(--weight-semibold);
    letter-spacing: var(--tracking-label);
    text-transform: uppercase;
    color: var(--color-text-dim);
    line-height: 1.9;
  }

  dd {
    margin: 0;
    min-width: 0;
    word-break: break-all;
  }

  dd.tnum {
    font-size: var(--text-xs);
    line-height: 1.9;
  }
</style>
