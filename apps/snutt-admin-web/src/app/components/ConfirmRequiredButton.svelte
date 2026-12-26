<script lang="ts">
  import Button from '../design-system/Button.svelte';
  import ConfirmPopup from './ConfirmPopup.svelte';

  /**
   * Button that opens ConfirmPopup before running onConfirm.
   * confirmTitle, confirmMessage, onConfirm, skipConfirm
   * confirmLabel (popup confirm button text, default '확인')
   * Button props (variant, size, loading, disabled, class, …) are forwarded. variant="danger" → danger popup.
   * Slot "summary": what will happen, shown inside the popup.
   */
  export let confirmTitle: string;
  export let confirmMessage: string;
  export let onConfirm: () => void;
  export let skipConfirm: boolean = false;
  export let confirmLabel = '확인';
  export let variant: 'primary' | 'third' | 'secondary' | 'danger' | 'danger-solid' | 'ghost' = 'primary';

  let isOpen = false;

  const onClickButton = () => {
    isOpen = true;
  };

  const onClickConfirm = () => {
    onConfirm();
    isOpen = false;
  };
</script>

<Button {...$$restProps} {variant} type="button" on:click={skipConfirm ? onClickConfirm : onClickButton}>
  <slot />
</Button>

<ConfirmPopup
  title={confirmTitle}
  description={confirmMessage}
  onConfirm={onClickConfirm}
  bind:isOpen
  {confirmLabel}
  summary={!!$$slots.summary}
  tone={variant === 'danger' || variant === 'danger-solid' ? 'danger' : 'default'}
>
  <slot name="summary" />
</ConfirmPopup>
