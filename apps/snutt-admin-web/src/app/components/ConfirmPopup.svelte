<script lang="ts">
  import Button from '../design-system/Button.svelte';
  import { uid } from '../design-system/field';

  /**
   * 되돌리기 어려운 작업 전의 확인창. Esc, 취소, 바깥 클릭으로 닫힌다.
   * 기본 slot 에는 대상 요약을 <dl class="kv"> 로 넣는다. confirmLabel 에는 실행할 일을 적는다.
   */
  export let isOpen: boolean;
  export let title: string;
  export let description: string;
  export let onConfirm: () => void;
  export let tone: 'default' | 'danger' = 'default';
  export let confirmLabel = '확인';
  export let cancelLabel = '취소';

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
  class="dialog"
  style:--dialog-w="440px"
  aria-labelledby={titleId}
  on:close={onClose}
  on:click={onBackdropClick}
>
  <form method="dialog" on:submit|preventDefault={onSubmit}>
    <div>
      <h2 id={titleId}>{title}</h2>
      <p>{description}</p>
    </div>
    <slot />
    <div class="dialog-buttons">
      <Button type="button" variant="third" on:click={onClose}>{cancelLabel}</Button>
      <Button type="submit" variant={tone === 'danger' ? 'danger-solid' : 'primary'}>{confirmLabel}</Button>
    </div>
  </form>
</dialog>

<style>
  p {
    margin-top: var(--space-1);
    font-size: var(--text-sm);
    color: var(--color-text-muted);
  }
</style>
