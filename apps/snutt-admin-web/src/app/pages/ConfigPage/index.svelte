<script lang="ts">
  import { createQuery } from '@tanstack/svelte-query';
  import { navigate } from 'svelte-routing';

  import type { OS } from '../../../entities/NativeClient';
  import { getServiceContext } from '../../contexts/ServiceContext';
  import DataTable from '../../design-system/DataTable.svelte';
  import FilterBar from '../../design-system/FilterBar.svelte';
  import Input from '../../design-system/Input.svelte';
  import Link from '../../design-system/Link.svelte';
  import PageHeader from '../../design-system/PageHeader.svelte';
  import Segment from '../../design-system/Segment.svelte';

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

  const onClickRow = (e: MouseEvent, key: string) => {
    // 이름 링크를 누른 클릭은 링크가 이미 처리한다
    if (e.target instanceof Element && e.target.closest('a')) return;
    navigate(`/config/${key}`);
  };

  const preview = (value: unknown) => JSON.stringify(value);
</script>

<div class="page">
  <PageHeader title="컨피그" />

  <FilterBar
    label="컨피그 조회 조건"
    submitLabel="다시 조회"
    submitVariant="third"
    loading={$query.isFetching}
    disabled={!versionValid}
    hint={versionValid ? undefined : '버전을 숫자로 입력하세요.'}
    on:submit={() => $query.refetch()}
  >
    <Segment
      label="OS"
      bind:value={os}
      options={[
        { value: 'android', label: 'Android' },
        { value: 'ios', label: 'iOS' },
      ]}
    />
    <Input label="Major" bind:value={version1} type="number" min="1" max="3" step="1" width="72px" />
    <Input label="Minor" bind:value={version2} type="number" min="0" step="1" width="72px" />
    <Input label="Patch" bind:value={version3} type="number" min="0" step="1" width="72px" />
  </FilterBar>

  {#if versionValid}
    <DataTable
      caption="컨피그 목록"
      columns={2}
      loading={$query.isLoading}
      error={$query.isError ? $query.error : undefined}
      onRetry={() => $query.refetch()}
      empty={$query.isSuccess && entries.length === 0}
      emptyText="이 버전에 내려가는 컨피그가 없습니다."
    >
      <svelte:fragment slot="head">
        <th scope="col" class="col-name">이름</th>
        <th scope="col">값</th>
      </svelte:fragment>
      {#each entries as [key, value] (key)}
        <tr on:click={(e) => onClickRow(e, key)}>
          <td class="name"><Link variant="plain" href={`/config/${key}`}>{key}</Link></td>
          <td><code class="value">{preview(value)}</code></td>
        </tr>
      {/each}
    </DataTable>
  {/if}
</div>

<style>
  .col-name {
    width: 280px;
  }

  tr {
    cursor: pointer;
  }

  tr:hover {
    background: var(--color-bg-subtle);
  }

  .name {
    font-weight: var(--weight-semibold);
    word-break: break-all;
  }

  .value {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    line-clamp: 3;
    overflow: hidden;
    min-width: 240px;
    color: var(--color-text-muted);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    word-break: break-all;
  }
</style>
