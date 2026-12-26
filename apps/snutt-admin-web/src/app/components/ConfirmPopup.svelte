<script lang="ts">
  import Button from '../design-system/Button.svelte';
  import { uid } from '../design-system/field';
  import Icon from '../design-system/Icon.svelte';

  /**
   * Confirmation step for risky actions (native <dialog>: focus stays inside, Esc / 취소 / backdrop close).
   * isOpen (bind), title, description, onConfirm
   * tone: default | danger (red confirm). confirmLabel / cancelLabel.
   * Default slot: summary of the target (what exactly will happen) rendered under the description.
   */
  export let isOpen: boolean;
  export let title: string;
  export let description: string;
  export let onConfirm: () => void;
  export let tone: 'default' | 'danger' = 'default';
  export let confirmLabel = '확인';
  export let cancelLabel = '취소';
  /** force the summary box on/off (defaults to whether a default slot was passed) */
  export let summary: boolean | undefined = undefined;

  const titleId = uid('confirm-title');
  let dialog: HTMLDialogElement | undefined;

  $: if (dialog) {
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }

  const onClose = () => {
    isOpen = false;
  };

  const onBackdropClick = (e: MouseEvent) => {
    if (e.target === dialog) onClose();
  };

  const onSubmit = () => {
    onConfirm();
  };
</script>

<!-- svelte-ignore a11y-click-events-have-key-events a11y-no-noninteractive-element-interactions -->
<dialog
  bind:this={dialog}
  class="confirm tone-{tone}"
  aria-labelledby={titleId}
  on:close={onClose}
  on:click={onBackdropClick}
>
  <form method="dialog" class="panel" on:submit|preventDefault={onSubmit}>
    <div class="head">
      <span class="mark"><Icon name={tone === 'danger' ? 'danger' : 'alert'} size={18} /></span>
      <div class="titles">
        <h2 id={titleId}>{title}</h2>
        <p class="desc">{description}</p>
      </div>
    </div>

    {#if summary ?? $$slots.default}
      <div class="summary"><slot /></div>
    {/if}

    <div class="buttons">
      <Button type="button" variant="third" on:click={onClose}>{cancelLabel}</Button>
      <Button type="submit" variant={tone === 'danger' ? 'danger-solid' : 'primary'}>
        {confirmLabel}
      </Button>
    </div>
  </form>
</dialog>

<style>
  dialog.confirm {
    width: min(440px, calc(100vw - 32px));
    padding: 0;
    border: 1px solid var(--color-line);
    border-radius: var(--radius-lg);
    background: var(--color-panel);
    color: var(--color-text);
    box-shadow: var(--shadow-pop);
    text-align: left;
    white-space: normal;
  }

  dialog.confirm.tone-danger {
    border-color: color-mix(in srgb, var(--color-danger) 60%, var(--color-line));
  }

  dialog.confirm::backdrop {
    background: var(--color-overlay);
  }

  dialog.confirm[open] {
    animation: rise var(--dur) var(--ease-out);
  }

  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(6px);
    }
  }

  .panel {
    display: flex;
    flex-direction: column;
    gap: var(--space-5);
    padding: var(--space-6);
  }

  .head {
    display: flex;
    gap: var(--space-3);
    align-items: flex-start;
  }

  .mark {
    display: grid;
    place-items: center;
    flex: none;
    width: 32px;
    height: 32px;
    border-radius: var(--radius-md);
    background: var(--color-attention-bg);
    color: var(--color-attention-ink);
    border: 1px solid var(--color-attention);
  }

  .tone-danger .mark {
    background: var(--color-danger-bg);
    color: var(--color-danger-ink);
    border-color: var(--color-danger);
  }

  .titles {
    min-width: 0;
  }

  h2 {
    font-size: var(--text-lg);
    font-weight: var(--weight-bold);
    line-height: var(--leading-tight);
  }

  .desc {
    margin-top: var(--space-1);
    font-size: var(--text-sm);
    color: var(--color-text-muted);
  }

  .summary {
    padding: var(--space-3) var(--space-4);
    border: 1px dashed var(--color-line);
    border-radius: var(--radius-md);
    font-size: var(--text-sm);
  }

  .buttons {
    display: flex;
    justify-content: flex-end;
    gap: var(--space-2);
  }
</style>
