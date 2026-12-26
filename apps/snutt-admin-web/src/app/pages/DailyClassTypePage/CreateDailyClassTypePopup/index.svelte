<script lang="ts">
  import { useQueryClient } from '@tanstack/svelte-query';
  import { onMount } from 'svelte';

  import { type Token } from '../../../../entities/Auth';
  import ConfirmPopup from '../../../components/ConfirmPopup.svelte';
  import { getServiceContext } from '../../../contexts/ServiceContext';
  import Button from '../../../design-system/Button.svelte';
  import Icon from '../../../design-system/Icon.svelte';
  import Input from '../../../design-system/Input.svelte';
  import Notice from '../../../design-system/Notice.svelte';

  export let token: Token;
  export let onClose: () => void;

  const { diaryService } = getServiceContext();
  const queryClient = useQueryClient();

  let dialog: HTMLDialogElement | undefined;
  let name = '';
  let errorMessage = '';
  let attempted = false;
  let isConfirmOpen = false;
  let submitting = false;

  $: nameError = attempted && !name.trim() ? '유형 이름을 입력하세요.' : undefined;

  const onClickReview = () => {
    attempted = true;
    errorMessage = '';
    if (!name.trim()) return;
    isConfirmOpen = true;
  };

  const onClickCreate = async () => {
    isConfirmOpen = false;
    submitting = true;
    try {
      await diaryService.createDailyClassType(
        {
          name,
        },
        token,
      );
      await queryClient.invalidateQueries({ queryKey: ['diaryService'] });
      onClose();
    } catch (err) {
      const message = err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.';
      errorMessage = message;
    } finally {
      submitting = false;
    }
  };

  const onCancel = (e: Event) => {
    if (submitting) e.preventDefault();
  };

  onMount(() => dialog?.showModal());
</script>

<dialog bind:this={dialog} class="create" aria-labelledby="create-type-title" on:cancel={onCancel} on:close={onClose}>
  <form class="panel" on:submit|preventDefault={onClickReview} novalidate>
    <header class="head">
      <div>
        <h2 id="create-type-title">수업 유형 추가</h2>
        <p class="desc">강의일기장 질문의 대상으로 지정할 수업 유형입니다.</p>
      </div>
      <button type="button" class="close" aria-label="닫기" on:click={onClose} disabled={submitting}>
        <Icon name="close" size={18} />
      </button>
    </header>

    <Input
      required
      type="text"
      label="이름"
      autocomplete="off"
      placeholder="예: 이론 강의"
      error={nameError}
      bind:value={name}
    />

    {#if errorMessage}
      <Notice tone="danger" title="수업 유형을 추가하지 못했습니다">
        <span class="mono">{errorMessage}</span>
      </Notice>
    {/if}

    <footer class="buttons">
      <Button type="button" variant="third" on:click={onClose} disabled={submitting}>취소</Button>
      <Button type="submit" loading={submitting}>내용 확인</Button>
    </footer>
  </form>
</dialog>

<ConfirmPopup
  bind:isOpen={isConfirmOpen}
  title="이 수업 유형을 추가할까요?"
  description="확인하면 유형이 등록됩니다."
  confirmLabel="유형 추가"
  cancelLabel="돌아가서 수정"
  onConfirm={onClickCreate}
>
  <dl class="summary">
    <dt>이름</dt>
    <dd>{name}</dd>
  </dl>
</ConfirmPopup>

<style>
  dialog.create {
    width: min(480px, calc(100vw - 32px));
    max-height: calc(100vh - 48px);
    padding: 0;
    border: 1px solid var(--color-line);
    border-radius: var(--radius-lg);
    background: var(--color-panel);
    color: var(--color-text);
    box-shadow: var(--shadow-pop);
  }

  dialog.create::backdrop {
    background: var(--color-overlay);
  }

  dialog.create[open] {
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
    gap: var(--space-6);
    padding: var(--space-6);
  }

  .head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: var(--space-4);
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

  .close {
    display: grid;
    place-items: center;
    flex: none;
    width: 32px;
    height: 32px;
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    background: none;
    color: var(--color-text-muted);
    cursor: pointer;
    transition:
      background-color var(--dur-fast) var(--ease-out),
      color var(--dur-fast) var(--ease-out);
  }

  .close:hover:not(:disabled) {
    background: var(--color-panel-hover);
    color: var(--color-text);
  }

  .close:focus-visible {
    outline: var(--focus-ring-width) solid var(--color-focus);
    outline-offset: var(--focus-ring-offset);
  }

  .buttons {
    display: flex;
    justify-content: flex-end;
    gap: var(--space-2);
    padding-top: var(--space-5);
    border-top: 1px dashed var(--color-line);
  }

  .summary {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: var(--space-1) var(--space-3);
    margin: 0;
  }

  dt {
    font-size: var(--text-2xs);
    font-weight: var(--weight-semibold);
    letter-spacing: var(--tracking-label);
    text-transform: uppercase;
    color: var(--color-text-dim);
    line-height: 1.9;
  }

  dd {
    margin: 0;
    min-width: 0;
    word-break: break-all;
  }
</style>
