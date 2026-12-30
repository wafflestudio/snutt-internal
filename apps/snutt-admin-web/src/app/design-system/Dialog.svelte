<script lang="ts">
  import { onMount } from 'svelte';

  import { uid } from './field';

  /**
   * 입력 창. 마운트되면 열리고, Esc 나 onClose 로 닫힌다. busy 동안은 닫히지 않는다.
   * slot: 기본(입력), footer(버튼). on:submit 은 preventDefault 된다.
   */
  export let title: string;
  export let onClose: () => void;
  export let busy = false;
  export let width = '480px';

  const titleId = uid('dialog-title');
  let dialog: HTMLDialogElement | undefined;

  const onCancel = (e: Event) => {
    if (busy) e.preventDefault();
  };

  onMount(() => dialog?.showModal());
</script>

<dialog
  bind:this={dialog}
  class="dialog"
  style:--dialog-w={width}
  aria-labelledby={titleId}
  on:cancel={onCancel}
  on:close={onClose}
>
  <form on:submit|preventDefault novalidate>
    <h2 id={titleId}>{title}</h2>
    <slot />
    <div class="dialog-buttons"><slot name="footer" /></div>
  </form>
</dialog>
