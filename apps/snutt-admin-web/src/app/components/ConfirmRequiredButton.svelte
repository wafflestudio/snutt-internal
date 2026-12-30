<script lang="ts">
  import Button from '../design-system/Button.svelte';
  import ConfirmPopup from './ConfirmPopup.svelte';

  /** 누르면 확인창을 거쳐 onConfirm 을 실행하는 버튼. slot "summary" 는 확인창의 대상 요약이다. */
  export let confirmTitle: string;
  export let confirmMessage: string;
  export let onConfirm: () => void;
  export let skipConfirm: boolean = false;
  export let confirmLabel = '확인';
  export let variant: 'primary' | 'third' | 'danger' | 'danger-solid' | 'ghost' = 'primary';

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
  tone={variant === 'danger' || variant === 'danger-solid' ? 'danger' : 'default'}
>
  <slot name="summary" />
</ConfirmPopup>
