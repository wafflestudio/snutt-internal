<script lang="ts">
  import { useLocation } from 'svelte-routing';

  import Link from '../../design-system/Link.svelte';
  import PageHeader from '../../design-system/PageHeader.svelte';

  const location = useLocation();
</script>

<div class="page">
  <PageHeader title="없는 페이지입니다" description={$location.pathname} />
  <Link href="/">홈으로</Link>
</div>
