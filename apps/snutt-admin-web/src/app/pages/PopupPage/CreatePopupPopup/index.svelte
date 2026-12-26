<script lang="ts">
  import { useQueryClient } from '@tanstack/svelte-query';
  import { onDestroy, onMount } from 'svelte';

  import { type Token } from '../../../../entities/Auth';
  import ConfirmPopup from '../../../components/ConfirmPopup.svelte';
  import { getServiceContext } from '../../../contexts/ServiceContext';
  import Button from '../../../design-system/Button.svelte';
  import Icon from '../../../design-system/Icon.svelte';
  import Input from '../../../design-system/Input.svelte';
  import Notice from '../../../design-system/Notice.svelte';

  export let token: Token;
  export let onClose: () => void;

  const { popupService } = getServiceContext();
  const queryClient = useQueryClient();

  let dialog: HTMLDialogElement | undefined;
  let file: File | null = null;
  let previewUrl = '';
  let key = '';
  let hiddenDays = '';
  let errorMessage = '';
  let attempted = false;
  let isConfirmOpen = false;
  let submitting = false;

  $: keyError = attempted && !key.trim() ? 'key를 입력하세요.' : undefined;
  $: hiddenDaysError =
    attempted && !/^\d+$/.test(hiddenDays.trim()) ? '숨김 일수를 0 이상의 정수로 입력하세요.' : undefined;
  $: fileError = attempted && !file ? '팝업 이미지를 선택하세요.' : undefined;

  const formatSize = (bytes: number) =>
    bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;

  const onChangeFileInput = (e: Event) => {
    const target = e.target as HTMLInputElement;
    file = target.files?.[0] ?? null;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = file ? URL.createObjectURL(file) : '';
  };

  const onClickReview = () => {
    attempted = true;
    errorMessage = '';
    if (!key.trim() || !/^\d+$/.test(hiddenDays.trim()) || !file) return;
    isConfirmOpen = true;
  };

  const onClickCreate = async () => {
    isConfirmOpen = false;
    submitting = true;
    try {
      await popupService.createPopup({ key, hiddenDays, file, token });
      await queryClient.invalidateQueries({ queryKey: ['PopupService'] });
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
  onDestroy(() => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
  });
</script>

<dialog bind:this={dialog} class="create" aria-labelledby="create-popup-title" on:cancel={onCancel} on:close={onClose}>
  <form class="panel" on:submit|preventDefault={onClickReview} novalidate>
    <header class="head">
      <div>
        <h2 id="create-popup-title">팝업 추가</h2>
        <p class="desc">다음 단계에서 내용을 한 번 더 확인합니다.</p>
      </div>
      <button type="button" class="close" aria-label="닫기" on:click={onClose} disabled={submitting}>
        <Icon name="close" size={18} />
      </button>
    </header>

    <div class="body">
      <div class="fields">
        <Input
          required
          type="text"
          label="Key"
          mono
          autocomplete="off"
          spellcheck="false"
          placeholder="예: 2026-spring-event"
          error={keyError}
          bind:value={key}
        />
        <Input
          required
          type="text"
          inputmode="numeric"
          label="숨김 일수"
          placeholder="예: 7"
          error={hiddenDaysError}
          bind:value={hiddenDays}
        />
      </div>

      <div class="upload-field" class:invalid={!!fileError}>
        <span class="field-label" id="popup-image-label">이미지<span class="req" aria-hidden="true">*</span></span>
        <label class="drop" class:has-file={!!file}>
          <input
            class="visually-hidden"
            type="file"
            accept="image/*"
            aria-labelledby="popup-image-label"
            aria-invalid={fileError ? true : undefined}
            on:change={onChangeFileInput}
          />
          {#if file && previewUrl}
            <img class="preview" src={previewUrl} alt="선택한 팝업 이미지 미리보기" />
          {:else}
            <span class="drop-empty">
              <Icon name="inbox" size={22} />
              <span class="drop-title">이미지 선택</span>
              <span class="drop-sub">PNG · JPG 등</span>
            </span>
          {/if}
        </label>
        {#if file}
          <p class="file-meta">
            <span class="file-name">{file.name}</span>
            <span class="mono">{formatSize(file.size)}</span>
          </p>
        {/if}
        {#if fileError}<p class="error" role="alert">{fileError}</p>{/if}
      </div>
    </div>

    {#if errorMessage}
      <Notice tone="danger" title="팝업을 추가하지 못했습니다">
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
  title="이 팝업을 추가할까요?"
  description="확인하면 이미지를 올리고 팝업을 등록합니다."
  confirmLabel="팝업 추가"
  cancelLabel="돌아가서 수정"
  onConfirm={onClickCreate}
>
  <div class="summary">
    {#if previewUrl}<img class="summary-thumb" src={previewUrl} alt="" />{/if}
    <dl>
      <dt>Key</dt>
      <dd class="mono">{key.trim()}</dd>
      <dt>숨김 일수</dt>
      <dd><span class="tnum">{hiddenDays.trim()}</span>일</dd>
      <dt>이미지</dt>
      <dd>{file?.name ?? ''}</dd>
    </dl>
  </div>
</ConfirmPopup>

<style>
  dialog.create {
    width: min(640px, calc(100vw - 32px));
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

  .body {
    display: grid;
    grid-template-columns: 1fr 200px;
    gap: var(--space-6);
    align-items: start;
  }

  .fields {
    display: flex;
    flex-direction: column;
    gap: var(--space-5);
  }

  .upload-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .field-label {
    font-size: var(--text-2xs);
    font-weight: var(--weight-semibold);
    letter-spacing: var(--tracking-label);
    text-transform: uppercase;
    color: var(--color-text-dim);
    line-height: var(--leading-tight);
  }

  .req {
    margin-left: 3px;
    color: var(--color-brand-ink);
  }

  .drop {
    display: grid;
    place-items: center;
    height: 240px;
    overflow: hidden;
    border: 1px dashed var(--color-line-strong);
    border-radius: var(--radius-md);
    background: var(--color-panel-2);
    cursor: pointer;
    transition:
      border-color var(--dur-fast) var(--ease-out),
      background-color var(--dur-fast) var(--ease-out);
  }

  .drop:hover {
    border-color: var(--color-text-muted);
    background: var(--color-panel-hover);
  }

  .drop:focus-within {
    outline: var(--focus-ring-width) solid var(--color-focus);
    outline-offset: 1px;
  }

  .drop.has-file {
    border-style: solid;
    border-color: var(--color-line);
  }

  .invalid .drop {
    border-color: var(--color-danger);
  }

  .drop-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-1);
    color: var(--color-text-muted);
  }

  .drop-title {
    margin-top: var(--space-1);
    font-size: var(--text-sm);
    font-weight: var(--weight-semibold);
    color: var(--color-text);
  }

  .drop-sub {
    font-size: var(--text-xs);
    color: var(--color-text-dim);
  }

  .preview {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .file-meta {
    display: flex;
    justify-content: space-between;
    gap: var(--space-2);
    font-size: var(--text-xs);
    color: var(--color-text-muted);
  }

  .file-name {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .error {
    font-size: var(--text-xs);
    line-height: var(--leading-tight);
    font-weight: var(--weight-medium);
    color: var(--color-danger-ink);
  }

  .buttons {
    display: flex;
    justify-content: flex-end;
    gap: var(--space-2);
    padding-top: var(--space-5);
    border-top: 1px dashed var(--color-line);
  }

  .summary {
    display: flex;
    gap: var(--space-4);
    align-items: flex-start;
  }

  .summary-thumb {
    flex: none;
    width: 64px;
    height: 88px;
    object-fit: contain;
    border: 1px solid var(--color-line);
    border-radius: var(--radius-sm);
    background: var(--color-panel-2);
  }

  dl {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: var(--space-1) var(--space-3);
    min-width: 0;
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

  dd.mono {
    font-size: var(--text-xs);
    line-height: 1.9;
  }

  @media (max-width: 640px) {
    .body {
      grid-template-columns: 1fr;
    }
  }
</style>
