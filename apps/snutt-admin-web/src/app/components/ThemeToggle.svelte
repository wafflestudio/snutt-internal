<script lang="ts">
  import type { Theme } from '../../entities/Screen';
  import { getServiceContext } from '../contexts/ServiceContext';
  import Icon from '../design-system/Icon.svelte';

  const { screenService } = getServiceContext();

  let theme: Theme = screenService.getCurrentTheme() ?? 'dark';

  // cycle order keeps neon as the third stop (easter egg)
  const items: Theme[] = ['dark', 'light', 'neon'];
  const LABEL: Record<Theme, string> = { dark: '다크', light: '라이트', neon: '네온' };
  const ICON = { dark: 'moon', light: 'sun', neon: 'spark' } as const;

  $: next = items[(items.indexOf(theme) + 1) % items.length];

  const onChange = () => {
    theme = next;
    screenService.setCurrentTheme(next);
  };
</script>

<button
  class="theme-toggle"
  type="button"
  on:click={onChange}
  title="테마 전환 ({LABEL[next]}로)"
  aria-label="테마: {LABEL[theme]}. 눌러서 {LABEL[next]}로 전환"
>
  <Icon name={ICON[theme]} size={15} />
  <span>{LABEL[theme]}</span>
</button>

<style>
  .theme-toggle {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    height: var(--control-h-sm);
    padding: 0 var(--space-3);
    border: 1px solid var(--color-line);
    border-radius: var(--radius-md);
    background: transparent;
    color: var(--color-text-muted);
    font-size: var(--text-sm);
    font-weight: var(--weight-medium);
    cursor: pointer;
    transition:
      color var(--dur-fast) var(--ease-out),
      border-color var(--dur-fast) var(--ease-out),
      background-color var(--dur-fast) var(--ease-out);
  }

  .theme-toggle:hover {
    color: var(--color-text);
    border-color: var(--color-line-strong);
    background: var(--color-panel);
  }

  .theme-toggle:focus-visible {
    outline: var(--focus-ring-width) solid var(--color-focus);
    outline-offset: var(--focus-ring-offset);
  }
</style>
