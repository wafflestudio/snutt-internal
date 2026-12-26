<script lang="ts">
  import { navigate } from 'svelte-routing';

  import { getEnvironmentContext } from '../../contexts/EnvironmentContext';
  import Badge from '../../design-system/Badge.svelte';
  import DataTable from '../../design-system/DataTable.svelte';
  import Icon from '../../design-system/Icon.svelte';
  import Link from '../../design-system/Link.svelte';
  import PageHeader from '../../design-system/PageHeader.svelte';
  import StatusCell from '../../design-system/StatusCell.svelte';
  import { NAV_SECTIONS } from '../../navigation';

  const { APP_ENV } = getEnvironmentContext();
</script>

<div class="page">
  <PageHeader title="SNUTT Admin" description="작업할 메뉴를 고르세요.">
    <svelte:fragment slot="actions">
      <span class="env">연결된 환경 <Badge>{APP_ENV}</Badge></span>
    </svelte:fragment>
  </PageHeader>

  <div class="board-meta">
    <span class="count">{NAV_SECTIONS.length}개 메뉴</span>
    <span class="legend"><b>강조된</b> 행은 실행 전에 대상을 한 번 더 확인하세요</span>
  </div>

  <DataTable caption="관리 메뉴" columns={4}>
    <svelte:fragment slot="head">
      <th scope="col" class="col-name">메뉴</th>
      <th scope="col">하는 일</th>
      <th scope="col" class="col-effect">작업</th>
      <th scope="col" class="col-path">경로</th>
    </svelte:fragment>
    {#each NAV_SECTIONS as section (section.href)}
      <tr class="is-link" class:is-held={section.caution} on:click={() => navigate(section.href)}>
        <td class="name">
          <Link variant="plain" href={section.href} class="row-link">{section.label}</Link>
        </td>
        <td class="muted">{section.description}</td>
        <td><StatusCell variant={section.caution ? 'hold' : 'mute'}>{section.actions}</StatusCell></td>
        <td class="id path-cell">
          <span class="path">{section.href}<Icon name="arrow-right" size={14} /></span>
        </td>
      </tr>
    {/each}
  </DataTable>
</div>

<style>
  .env {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    font-size: var(--text-sm);
    color: var(--color-text-dim);
  }

  .col-name {
    width: 200px;
  }

  .col-effect {
    width: 150px;
  }

  .col-path {
    width: 200px;
  }

  @media (max-width: 1200px) {
    .col-path,
    .path-cell {
      display: none;
    }
  }

  .name {
    font-size: var(--text-lg);
    font-weight: var(--weight-semibold);
    white-space: nowrap;
  }

  .name :global(.row-link) {
    color: var(--color-text);
  }

  :global(tr.is-held) .name :global(.row-link) {
    color: var(--color-attention-ink);
  }

  .path {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
  }

  .path :global(svg) {
    color: var(--color-text-dim);
    transition: transform var(--dur-fast) var(--ease-out);
  }

  tr:hover .path :global(svg) {
    transform: translateX(2px);
    color: var(--color-brand-ink);
  }
</style>
