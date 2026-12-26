<script lang="ts">
  import { createQuery } from '@tanstack/svelte-query';
  import { navigate } from 'svelte-routing';

  import type { OS } from '../../../entities/NativeClient';
  import { getServiceContext } from '../../contexts/ServiceContext';
  import DataTable from '../../design-system/DataTable.svelte';
  import FilterBar from '../../design-system/FilterBar.svelte';
  import Icon from '../../design-system/Icon.svelte';
  import Input from '../../design-system/Input.svelte';
  import Link from '../../design-system/Link.svelte';
  import PageHeader from '../../design-system/PageHeader.svelte';
  import Segment from '../../design-system/Segment.svelte';
  import Select from '../../design-system/Select.svelte';

  const { configService } = getServiceContext();

  let os: OS = 'android';
  let version1 = '3',
    version2 = '5',
    version3 = '0';

  $: ver1Num = parseInt(version1);
  $: ver2Num = parseInt(version2);
  $: ver3Num = parseInt(version3);
  $: versionValid = !isNaN(ver1Num) && !isNaN(ver2Num) && !isNaN(ver3Num);

  $: query = createQuery({
    queryKey: ['configs', { os, ver1Num, ver2Num, ver3Num }] as const,
    queryFn: async ({ queryKey: [, v] }) => {
      return configService.getConfigs({
        os: v.os,
        version: `${v.ver1Num}.${v.ver2Num}.${v.ver3Num}`,
      });
    },
    enabled: !isNaN(ver1Num) && !isNaN(ver2Num) && !isNaN(ver3Num),
  });

  $: entries = $query.data ? Object.entries($query.data) : [];

  const preview = (value: unknown) => JSON.stringify(value);
  const keyCount = (value: unknown) =>
    value && typeof value === 'object' && !Array.isArray(value) ? Object.keys(value).length : null;
</script>

<div class="page">
  <PageHeader
    title="컨피그"
    description="선택한 OS와 앱 버전에서 클라이언트가 받는 컨피그 값입니다. 행을 누르면 버전 조건별 원본을 봅니다."
  />

  <div class="strip">
    <FilterBar
      label="컨피그 조회 조건"
      submitLabel="다시 조회"
      loading={$query.isFetching}
      disabled={!versionValid}
      on:submit={() => $query.refetch()}
    >
      <Segment width="150px">
        <Select bind:value={os} values={['android', 'ios'].map((item) => ({ value: item, label: item }))} label="OS" />
      </Segment>
      <Segment width="104px">
        <Input label="Major" bind:value={version1} type="number" min="1" max="3" step="1" mono />
      </Segment>
      <Segment width="104px">
        <Input label="Minor" bind:value={version2} type="number" min="0" step="1" mono />
      </Segment>
      <Segment width="104px">
        <Input label="Patch" bind:value={version3} type="number" min="0" step="1" mono />
      </Segment>
      <Segment label="조회 대상" grow>
        {#if versionValid}
          <span class="target mono">{os} {ver1Num}.{ver2Num}.{ver3Num}</span>
        {:else}
          <span class="target invalid">버전을 숫자로 입력하세요</span>
        {/if}
      </Segment>
    </FilterBar>
  </div>

  <div class="board-meta">
    {#if versionValid && $query.isSuccess}
      <span class="count">{entries.length}개 컨피그</span>
    {/if}
    <span class="legend">조건을 바꾸면 바로 다시 조회합니다</span>
  </div>

  <DataTable
    caption="컨피그 목록"
    columns={3}
    loading={versionValid && $query.isLoading}
    error={versionValid && $query.isError ? $query.error : undefined}
    onRetry={() => $query.refetch()}
    empty={!versionValid || ($query.isSuccess && entries.length === 0)}
    emptyTitle={versionValid ? '이 버전에 내려가는 컨피그가 없습니다' : '버전을 입력하세요'}
    emptyDescription={versionValid
      ? 'OS나 버전을 바꿔서 다시 확인하세요.'
      : 'Major, Minor, Patch를 모두 숫자로 넣으면 조회합니다.'}
  >
    <svelte:fragment slot="head">
      <th scope="col" class="col-name">이름</th>
      <th scope="col">내려가는 값</th>
      <th scope="col" class="col-go"><span class="visually-hidden">상세</span></th>
    </svelte:fragment>
    {#each entries as [key, value] (key)}
      {@const count = keyCount(value)}
      <tr class="is-link" on:click={() => navigate(`/config/${key}`)}>
        <td class="name">
          <Link variant="plain" href={`/config/${key}`} class="row-link">{key}</Link>
          {#if count !== null}<small class="keys">키 {count}개</small>{/if}
        </td>
        <td class="value-cell"><code class="value">{preview(value)}</code></td>
        <td class="go"><Icon name="chevron-right" size={16} /></td>
      </tr>
    {/each}
  </DataTable>
</div>

<style>
  .strip {
    margin-top: var(--space-6);
  }

  .target {
    font-size: var(--text-lg);
    color: var(--color-text);
  }

  .target.invalid {
    font-size: var(--text-sm);
    color: var(--color-attention-ink);
  }

  .col-name {
    width: 300px;
  }

  .col-go {
    width: 48px;
  }

  .name,
  .value-cell {
    vertical-align: top;
    padding-top: var(--space-4);
    padding-bottom: var(--space-4);
  }

  .name :global(.row-link) {
    font-family: var(--font-mono);
    font-size: var(--text-md);
    font-weight: var(--weight-semibold);
    color: var(--color-text);
    word-break: break-all;
  }

  .keys {
    display: block;
    margin-top: 4px;
    font-size: var(--text-xs);
    color: var(--color-text-dim);
  }

  .value {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    line-clamp: 3;
    overflow: hidden;
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    line-height: 1.6;
    color: var(--color-text-muted);
    word-break: break-all;
  }

  .go {
    text-align: right;
    color: var(--color-text-dim);
  }

  .go :global(svg) {
    transition: transform var(--dur-fast) var(--ease-out);
  }

  tr:hover .go {
    color: var(--color-brand-ink);
  }

  tr:hover .go :global(svg) {
    transform: translateX(2px);
  }
</style>
