<script lang="ts">
  import { createQuery, useQueryClient } from '@tanstack/svelte-query';

  import type { Token } from '../../../entities/Auth';
  import ConfirmRequiredButton from '../../components/ConfirmRequiredButton.svelte';
  import { getServiceContext } from '../../contexts/ServiceContext';
  import Button from '../../design-system/Button.svelte';
  import DataTable from '../../design-system/DataTable.svelte';
  import Notice from '../../design-system/Notice.svelte';
  import PageHeader from '../../design-system/PageHeader.svelte';
  import { errorMessage } from '../../errorMessage';
  import CreatePopupPopup from './CreatePopupPopup/index.svelte';

  export let token: Token;

  const queryClient = useQueryClient();

  const { popupService } = getServiceContext();

  let isCreatePopupOpen = false;

  $: popupQuery = createQuery({
    queryKey: ['PopupService', 'getCurrentPopups'],
    queryFn: () => popupService.getCurrentPopups(),
  });

  let deleteError = '';

  const onClickDelete = async (id: string) => {
    deleteError = '';
    try {
      await popupService.deletePopup({ id, token });
      queryClient.invalidateQueries({ queryKey: ['PopupService'] });
    } catch (err) {
      deleteError = errorMessage(err) ?? '요청이 실패했습니다.';
    }
  };

  const hiddenLabel = (days: number | null | undefined) => (days === null || days === undefined ? '-' : `${days}일`);

  $: popups = $popupQuery.data ?? [];
</script>

<div class="page">
  <PageHeader title="팝업">
    <svelte:fragment slot="actions">
      <Button on:click={() => (isCreatePopupOpen = true)}>팝업 추가</Button>
    </svelte:fragment>
  </PageHeader>

  {#if deleteError}
    <Notice tone="danger" title="제거하지 못했습니다">{deleteError}</Notice>
  {/if}

  <DataTable
    caption="현재 팝업 목록"
    columns={4}
    loading={$popupQuery.isLoading}
    error={$popupQuery.error}
    onRetry={() => $popupQuery.refetch()}
    empty={$popupQuery.isSuccess && popups.length === 0}
    emptyText="등록된 팝업이 없습니다."
  >
    <svelte:fragment slot="head">
      <th scope="col" class="col-thumb">이미지</th>
      <th scope="col">key</th>
      <th scope="col">숨김 일수</th>
      <th scope="col" class="actions"><span class="visually-hidden">작업</span></th>
    </svelte:fragment>
    {#each popups as popup (popup.id)}
      <tr>
        <td>
          <a class="thumb" href={popup.url} target="_blank" rel="noreferrer" title="원본 이미지를 새 탭에서 보기">
            <img src={popup.url} alt="{popup.key} 팝업 이미지" loading="lazy" />
          </a>
        </td>
        <td>
          <div>{popup.key}</div>
          <div class="muted">{popup.id}</div>
        </td>
        <td>{hiddenLabel(popup.hiddenDays)}</td>
        <td class="actions">
          <ConfirmRequiredButton
            variant="danger"
            confirmTitle="이 팝업을 제거할까요?"
            confirmMessage="이 작업은 되돌릴 수 없습니다."
            confirmLabel="팝업 제거"
            onConfirm={() => onClickDelete(popup.id)}
          >
            제거
            <div slot="summary" class="target">
              <img class="target-thumb" src={popup.url} alt="" />
              <dl class="kv">
                <dt>key</dt>
                <dd>{popup.key}</dd>
                <dt>ID</dt>
                <dd>{popup.id}</dd>
                <dt>숨김 일수</dt>
                <dd>{hiddenLabel(popup.hiddenDays)}</dd>
              </dl>
            </div>
          </ConfirmRequiredButton>
        </td>
      </tr>
    {/each}
  </DataTable>

  {#if isCreatePopupOpen}
    <CreatePopupPopup {token} onClose={() => (isCreatePopupOpen = false)} />
  {/if}
</div>

<style>
  .col-thumb {
    width: 80px;
  }

  .thumb {
    display: block;
    width: 56px;
    height: 72px;
    overflow: hidden;
    border: 1px solid var(--color-line);
    border-radius: var(--radius);
  }

  .thumb img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .target {
    display: flex;
    align-items: flex-start;
    gap: var(--space-4);
  }

  .target-thumb {
    flex: none;
    width: 48px;
    height: 64px;
    object-fit: contain;
    border: 1px solid var(--color-line);
    border-radius: var(--radius);
  }
</style>
