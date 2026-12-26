<script lang="ts">
  import { useLocation } from 'svelte-routing';

  import EmptyState from '../../design-system/EmptyState.svelte';
  import Link from '../../design-system/Link.svelte';
  import Paper from '../../design-system/Paper.svelte';

  const location = useLocation();
</script>

<div class="page">
  <Paper padding="none">
    <EmptyState
      title="없는 페이지입니다"
      icon="search"
      description="주소가 바뀌었거나 잘못 입력되었을 수 있습니다. 메뉴에서 작업을 고르세요."
    >
      <code class="path">{$location.pathname}</code>
      <svelte:fragment slot="actions">
        <Link variant="inline" href="/">홈으로 돌아가기</Link>
      </svelte:fragment>
    </EmptyState>
  </Paper>
</div>

<style>
  .path {
    padding: 2px var(--space-2);
    border-radius: var(--radius-sm);
    background: var(--color-panel-2);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--color-text-muted);
  }
</style>
