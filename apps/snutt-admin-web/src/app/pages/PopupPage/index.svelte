<script lang="ts">
  import { createQuery, useQueryClient } from '@tanstack/svelte-query';

  import type { Token } from '../../../entities/Auth';
  import ConfirmRequiredButton from '../../components/ConfirmRequiredButton.svelte';
  import { getServiceContext } from '../../contexts/ServiceContext';
  import Button from '../../design-system/Button.svelte';
  import DataTable from '../../design-system/DataTable.svelte';
  import PageHeader from '../../design-system/PageHeader.svelte';
  import CreatePopupPopup from './CreatePopupPopup/index.svelte';

  export let token: Token;

  const queryClient = useQueryClient();

  const { popupService } = getServiceContext();

  let isCreatePopupOpen = false;

  $: popupQuery = createQuery({
    queryKey: ['PopupService', 'getCurrentPopups'],
    queryFn: () => popupService.getCurrentPopups(),
  });

  const onClickDelete = async (id: string) => {
    try {
      await popupService.deletePopup({ id, token });
      queryClient.invalidateQueries({ queryKey: ['PopupService'] });
    } catch (err) {}
  };

  const hiddenLabel = (days: number | null | undefined) => (days === null || days === undefined ? '—' : `${days}일`);

  $: popups = $popupQuery.data ?? [];
</script>

<div class="page">
  <PageHeader title="팝업" description="현재 앱에 등록된 팝업을 추가하고 제거합니다.">
    <svelte:fragment slot="actions">
      <Button on:click={() => (isCreatePopupOpen = true)}>팝업 추가</Button>
    </svelte:fragment>
  </PageHeader>

  <div class="board-meta">
    {#if $popupQuery.isSuccess}
      <span class="count">{popups.length}개 팝업</span>
    {/if}
  </div>

  <DataTable
    caption="현재 팝업 목록"
    columns={4}
    loading={$popupQuery.isLoading}
    error={$popupQuery.error}
    onRetry={() => $popupQuery.refetch()}
    empty={$popupQuery.isSuccess && popups.length === 0}
    emptyTitle="등록된 팝업이 없습니다"
    emptyDescription="‘팝업 추가’로 이미지와 key를 등록하세요."
  >
    <svelte:fragment slot="head">
      <th scope="col" class="col-thumb">이미지</th>
      <th scope="col">Key</th>
      <th scope="col" class="col-hidden">숨김 일수</th>
      <th scope="col" class="actions">작업</th>
    </svelte:fragment>
    {#each popups as popup (popup.id)}
      <tr>
        <td class="thumb-cell">
          <a class="thumb" href={popup.url} target="_blank" rel="noreferrer" title="원본 이미지를 새 탭에서 보기">
            <img src={popup.url} alt="{popup.key} 팝업 이미지" loading="lazy" />
          </a>
        </td>
        <td>
          <span class="key mono">{popup.key}</span>
          <span class="sub mono">{popup.id}</span>
        </td>
        <td class="tnum">{hiddenLabel(popup.hiddenDays)}</td>
        <td class="actions">
          <ConfirmRequiredButton
            size="sm"
            variant="danger"
            confirmTitle="이 팝업을 제거할까요?"
            confirmMessage="이 작업은 되돌릴 수 없습니다."
            confirmLabel="팝업 제거"
            onConfirm={() => onClickDelete(popup.id)}
          >
            제거
            <div slot="summary" class="target">
              <img class="target-thumb" src={popup.url} alt="" />
              <dl>
                <dt>Key</dt>
                <dd class="mono">{popup.key}</dd>
                <dt>ID</dt>
                <dd class="mono">{popup.id}</dd>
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
    width: 96px;
  }

  .col-hidden {
    width: 150px;
  }

  td.thumb-cell {
    height: auto;
  }

  .thumb {
    display: grid;
    place-items: center;
    width: 56px;
    height: 72px;
    overflow: hidden;
    border: 1px solid var(--color-line);
    border-radius: var(--radius-sm);
    background: var(--color-panel-2);
    transition: border-color var(--dur-fast) var(--ease-out);
  }

  .thumb:hover {
    border-color: var(--color-line-strong);
  }

  .thumb:focus-visible {
    outline: var(--focus-ring-width) solid var(--color-focus);
    outline-offset: var(--focus-ring-offset);
  }

  .thumb img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .key {
    display: block;
    font-size: var(--text-md);
    font-weight: var(--weight-semibold);
    color: var(--color-text);
    word-break: break-all;
  }

  .sub {
    display: block;
    margin-top: 2px;
    font-size: var(--text-xs);
    color: var(--color-text-dim);
  }

  .target {
    display: flex;
    gap: var(--space-4);
    align-items: flex-start;
  }

  .target-thumb {
    flex: none;
    width: 48px;
    height: 64px;
    object-fit: contain;
    border: 1px solid var(--color-line);
    border-radius: var(--radius-sm);
    background: var(--color-panel-2);
  }

  dl {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: var(--space-1) var(--space-3);
    min-width: 0;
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
    color: var(--color-text);
  }

  dd.mono {
    font-size: var(--text-xs);
    line-height: 1.9;
  }
</style>
