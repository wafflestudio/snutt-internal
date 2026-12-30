<script lang="ts">
  import { useQueryClient } from '@tanstack/svelte-query';
  import { onDestroy } from 'svelte';

  import { type Token } from '../../../../entities/Auth';
  import ConfirmPopup from '../../../components/ConfirmPopup.svelte';
  import { getServiceContext } from '../../../contexts/ServiceContext';
  import Button from '../../../design-system/Button.svelte';
  import Dialog from '../../../design-system/Dialog.svelte';
  import { uid } from '../../../design-system/field';
  import Input from '../../../design-system/Input.svelte';
  import Notice from '../../../design-system/Notice.svelte';
  import { errorMessage } from '../../../errorMessage';

  export let token: Token;
  export let onClose: () => void;

  const { popupService } = getServiceContext();
  const queryClient = useQueryClient();

  const fileInputId = uid('popup-image');
  let file: File | null = null;
  let previewUrl = '';
  let key = '';
  let hiddenDays = '';
  let submitError = '';
  let attempted = false;
  let isConfirmOpen = false;
  let submitting = false;

  $: keyError = attempted && !key.trim() ? 'key를 입력하세요.' : undefined;
  $: hiddenDaysError =
    attempted && !/^\d+$/.test(hiddenDays.trim()) ? '숨김 일수를 0 이상의 정수로 입력하세요.' : undefined;
  $: fileError = attempted && !file ? '팝업 이미지를 선택하세요.' : undefined;

  const onChangeFileInput = (e: Event) => {
    const target = e.target as HTMLInputElement;
    file = target.files?.[0] ?? null;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = file ? URL.createObjectURL(file) : '';
  };

  const onClickReview = () => {
    attempted = true;
    submitError = '';
    if (!key.trim() || !/^\d+$/.test(hiddenDays.trim()) || !file) return;
    isConfirmOpen = true;
  };

  const onClickCreate = async () => {
    isConfirmOpen = false;
    submitting = true;
    try {
      await popupService.createPopup({ key: key.trim(), hiddenDays, file, token });
      await queryClient.invalidateQueries({ queryKey: ['PopupService'] });
      onClose();
    } catch (err) {
      submitError = errorMessage(err) ?? '요청이 실패했습니다.';
    } finally {
      submitting = false;
    }
  };

  onDestroy(() => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
  });
</script>

<Dialog title="팝업 추가" {onClose} busy={submitting} width="560px" on:submit={onClickReview}>
  <Input
    required
    type="text"
    label="key"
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

  <div class="field">
    <label class="field-label" for={fileInputId}>이미지<span class="field-required" aria-hidden="true">*</span></label>
    <input
      id={fileInputId}
      type="file"
      accept="image/*"
      aria-invalid={fileError ? true : undefined}
      aria-describedby={fileError ? `${fileInputId}-error` : undefined}
      on:change={onChangeFileInput}
    />
    {#if file && previewUrl}
      <img class="preview" src={previewUrl} alt="선택한 팝업 이미지 미리보기" />
    {/if}
    {#if fileError}<p class="field-error" id="{fileInputId}-error" role="alert">{fileError}</p>{/if}
  </div>

  {#if submitError}
    <Notice tone="danger" title="팝업을 추가하지 못했습니다">{submitError}</Notice>
  {/if}

  <svelte:fragment slot="footer">
    <Button type="button" variant="third" on:click={onClose} disabled={submitting}>취소</Button>
    <Button type="submit" loading={submitting}>내용 확인</Button>
  </svelte:fragment>
</Dialog>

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
    <dl class="kv">
      <dt>key</dt>
      <dd>{key.trim()}</dd>
      <dt>숨김 일수</dt>
      <dd>{hiddenDays.trim()}일</dd>
      <dt>이미지</dt>
      <dd>{file?.name ?? ''}</dd>
    </dl>
  </div>
</ConfirmPopup>

<style>
  .preview {
    align-self: flex-start;
    max-width: 100%;
    max-height: 240px;
    margin-top: var(--space-2);
  }

  .summary {
    display: flex;
    align-items: flex-start;
    gap: var(--space-4);
  }

  .summary-thumb {
    flex: none;
    width: 64px;
    height: 88px;
    object-fit: contain;
    border: 1px solid var(--color-line);
    border-radius: var(--radius);
  }
</style>
