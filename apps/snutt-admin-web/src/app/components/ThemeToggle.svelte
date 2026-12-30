<script lang="ts">
  import type { Theme } from '../../entities/Screen';
  import { getServiceContext } from '../contexts/ServiceContext';
  import Button from '../design-system/Button.svelte';

  const { screenService } = getServiceContext();

  let theme: Theme = screenService.getCurrentTheme() ?? 'dark';

  const items: Theme[] = ['dark', 'light', 'neon'];
  const LABEL: Record<Theme, string> = { dark: '다크', light: '라이트', neon: '네온' };

  $: next = items[(items.indexOf(theme) + 1) % items.length];

  const onChange = () => {
    theme = next;
    screenService.setCurrentTheme(next);
  };
</script>

<Button variant="ghost" type="button" on:click={onChange}>테마: {LABEL[theme]}</Button>
