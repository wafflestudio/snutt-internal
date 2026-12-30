<script lang="ts">
  import { useQueryClient } from '@tanstack/svelte-query';

  import { type Token } from '../../../../entities/Auth';
  import ConfirmPopup from '../../../components/ConfirmPopup.svelte';
  import { getServiceContext } from '../../../contexts/ServiceContext';
  import Button from '../../../design-system/Button.svelte';
  import Dialog from '../../../design-system/Dialog.svelte';
  import Input from '../../../design-system/Input.svelte';
  import Notice from '../../../design-system/Notice.svelte';
  import { errorMessage } from '../../../errorMessage';

  export let token: Token;
  export let onClose: () => void;

  const { diaryService } = getServiceContext();
  const queryClient = useQueryClient();

  let name = '';
  let submitError = '';
  let attempted = false;
  let isConfirmOpen = false;
  let submitting = false;

  $: nameError = attempted && !name.trim() ? '유형 이름을 입력하세요.' : undefined;

  const onClickReview = () => {
    attempted = true;
    submitError = '';
    if (!name.trim()) return;
    isConfirmOpen = true;
  };

  const onClickCreate = async () => {
    isConfirmOpen = false;
    submitting = true;
    try {
      await diaryService.createDailyClassType(
        {
          name: name.trim(),
        },
        token,
      );
      await queryClient.invalidateQueries({ queryKey: ['diaryService'] });
      onClose();
    } catch (err) {
      submitError = errorMessage(err) ?? '요청이 실패했습니다.';
    } finally {
      submitting = false;
    }
  };
</script>

<Dialog title="수업 유형 추가" {onClose} busy={submitting} width="400px" on:submit={onClickReview}>
  <Input
    required
    type="text"
    label="이름"
    autocomplete="off"
    placeholder="예: 이론 강의"
    error={nameError}
    bind:value={name}
  />

  {#if submitError}
    <Notice tone="danger" title="수업 유형을 추가하지 못했습니다">{submitError}</Notice>
  {/if}

  <svelte:fragment slot="footer">
    <Button type="button" variant="third" on:click={onClose} disabled={submitting}>취소</Button>
    <Button type="submit" loading={submitting}>내용 확인</Button>
  </svelte:fragment>
</Dialog>

<ConfirmPopup
  bind:isOpen={isConfirmOpen}
  title="이 수업 유형을 추가할까요?"
  description="확인하면 유형이 등록됩니다."
  confirmLabel="유형 추가"
  cancelLabel="돌아가서 수정"
  onConfirm={onClickCreate}
>
  <dl class="kv">
    <dt>이름</dt>
    <dd>{name.trim()}</dd>
  </dl>
</ConfirmPopup>
