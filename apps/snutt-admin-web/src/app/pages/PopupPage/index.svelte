<script lang="ts">
  import { createQuery, useQueryClient } from '@tanstack/svelte-query';

  import type { Token } from '../../../entities/Auth';
  import ConfirmRequiredButton from '../../components/ConfirmRequiredButton.svelte';
  import { getServiceContext } from '../../contexts/ServiceContext';
  import Button from '../../design-system/Button.svelte';
  import ListState from '../../design-system/ListState.svelte';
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

  <ListState
    loading={$popupQuery.isLoading}
    error={$popupQuery.error}
    onRetry={() => $popupQuery.refetch()}
    empty={$popupQuery.isSuccess && popups.length === 0}
    emptyText="지금 앱에 뜨는 팝업이 없습니다."
  >
    <ul class="rows">
      {#each popups as popup (popup.id)}
        <li>
          <a class="image" href={popup.url} target="_blank" rel="noreferrer" title="원본 이미지를 새 탭에서 보기">
            <img src={popup.url} alt="{popup.key} 팝업 이미지" loading="lazy" />
          </a>
          <div class="text">
            <p class="key">{popup.key}</p>
            <p class="muted id">{popup.id}</p>
          </div>
          <span class="muted days">숨김 일수 {hiddenLabel(popup.hiddenDays)}</span>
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
        </li>
      {/each}
    </ul>
  </ListState>

  {#if isCreatePopupOpen}
    <CreatePopupPopup {token} onClose={() => (isCreatePopupOpen = false)} />
  {/if}
</div>

<style>
  li {
    display: flex;
    align-items: center;
    gap: var(--space-4);
    padding: 10px var(--space-5) 10px 10px;
  }

  .image {
    flex: none;
    width: 48px;
    height: 60px;
    padding: 4px;
    border-radius: var(--radius);
    background: var(--color-bg-subtle);
    transition: background-color 0.15s;
  }

  .image:hover {
    background: var(--color-bg-hover);
  }

  .image img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .text {
    flex: 1;
    min-width: 0;
  }

  .key {
    font-weight: var(--weight-semibold);
    overflow-wrap: anywhere;
  }

  .id {
    font-size: var(--text-xs);
    overflow-wrap: anywhere;
  }

  .days {
    margin-right: var(--space-4);
    font-size: var(--text-sm);
    white-space: nowrap;
  }

  @media (max-width: 760px) {
    .days {
      margin-right: 0;
    }
  }

  .target {
    display: flex;
    align-items: flex-start;
    gap: var(--space-5);
  }

  .target-thumb {
    flex: none;
    width: 72px;
    max-height: 96px;
    object-fit: contain;
    border-radius: var(--radius);
  }
</style>
