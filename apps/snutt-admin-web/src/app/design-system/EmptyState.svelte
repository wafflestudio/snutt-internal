<script lang="ts">
  import Icon, { type IconName } from './Icon.svelte';

  /**
   * Empty result inside a board or page. Teach the next step, don't just say "nothing here".
   * title, description; slot "actions" for a button / link. icon: Icon name (default 'inbox')
   */
  export let title: string;
  export let description: string | undefined = undefined;
  export let icon: IconName = 'inbox';
  let klass = '';
  export { klass as class };
</script>

<div class="empty {klass}">
  <span class="icon"><Icon name={icon} size={22} /></span>
  <p class="title">{title}</p>
  {#if description}<p class="desc">{description}</p>{/if}
  <slot />
  {#if $$slots.actions}<div class="actions"><slot name="actions" /></div>{/if}
</div>

<style>
  .empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: var(--space-2);
    padding: var(--space-12) var(--space-6);
  }

  .icon {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    margin-bottom: var(--space-1);
    border: 1px dashed var(--color-line);
    border-radius: var(--radius-md);
    color: var(--color-text-dim);
  }

  .title {
    font-size: var(--text-lg);
    font-weight: var(--weight-semibold);
    color: var(--color-text);
  }

  .desc {
    max-width: 52ch;
    font-size: var(--text-sm);
    color: var(--color-text-muted);
  }

  .actions {
    display: flex;
    gap: var(--space-2);
    margin-top: var(--space-3);
  }
</style>
