<script lang="ts">
  import { createQuery, useQueryClient } from '@tanstack/svelte-query';

  import type { Token } from '../../../entities/Auth';
  import ConfirmRequiredButton from '../../components/ConfirmRequiredButton.svelte';
  import { getServiceContext } from '../../contexts/ServiceContext';
  import Button from '../../design-system/Button.svelte';
  import DataTable from '../../design-system/DataTable.svelte';
  import Notice from '../../design-system/Notice.svelte';
  import PageHeader from '../../design-system/PageHeader.svelte';
  import Status from '../../design-system/Status.svelte';
  import { errorMessage } from '../../errorMessage';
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

  let deleteError = '';

  const onClickDelete = async (name: string) => {
    deleteError = '';
    try {
      await diaryService.deleteDailyClassType(name, token);
      queryClient.invalidateQueries({ queryKey: ['diaryService'] });
    } catch (err) {
      deleteError = errorMessage(err) ?? '요청이 실패했습니다.';
    }
  };

  $: types = $dailyClassTypesQuery.data ?? [];
</script>

<div class="page">
  <PageHeader title="Daily Class Type">
    <svelte:fragment slot="actions">
      <Button on:click={() => (isCreateQuestionOpen = true)}>유형 추가</Button>
    </svelte:fragment>
  </PageHeader>

  {#if deleteError}
    <Notice tone="danger" title="제거하지 못했습니다">{deleteError}</Notice>
  {/if}

  <DataTable
    caption="Daily Class Type 목록"
    columns={4}
    loading={$dailyClassTypesQuery.isLoading}
    error={$dailyClassTypesQuery.error}
    onRetry={() => $dailyClassTypesQuery.refetch()}
    empty={$dailyClassTypesQuery.isSuccess && types.length === 0}
    emptyText="등록된 수업 유형이 없습니다."
  >
    <svelte:fragment slot="head">
      <th scope="col">이름</th>
      <th scope="col">ID</th>
      <th scope="col">상태</th>
      <th scope="col" class="actions"><span class="visually-hidden">작업</span></th>
    </svelte:fragment>
    {#each types as dailyClassType (dailyClassType.id)}
      <tr>
        <td>{dailyClassType.name}</td>
        <td class="muted">{dailyClassType.id}</td>
        <td>
          <Status tone={dailyClassType.active ? 'default' : 'muted'}>{dailyClassType.active ? '활성' : '비활성'}</Status
          >
        </td>
        <td class="actions">
          {#if dailyClassType.active == true}
            <ConfirmRequiredButton
              variant="danger"
              confirmTitle="이 수업 유형을 제거할까요?"
              confirmMessage="이 작업은 되돌릴 수 없습니다."
              confirmLabel="유형 제거"
              onConfirm={() => onClickDelete(dailyClassType.name)}
            >
              제거
              <dl slot="summary" class="kv">
                <dt>이름</dt>
                <dd>{dailyClassType.name}</dd>
                <dt>ID</dt>
                <dd>{dailyClassType.id}</dd>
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
