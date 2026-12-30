<script lang="ts">
  import { createMutation } from '@tanstack/svelte-query';

  import type { Token } from '../../../entities/Auth';
  import type { PushNotificationType } from '../../../entities/PushNotification';
  import ConfirmRequiredButton from '../../components/ConfirmRequiredButton.svelte';
  import { getServiceContext } from '../../contexts/ServiceContext';
  import Checkbox from '../../design-system/Checkbox.svelte';
  import Input from '../../design-system/Input.svelte';
  import Notice from '../../design-system/Notice.svelte';
  import PageHeader from '../../design-system/PageHeader.svelte';
  import Select from '../../design-system/Select.svelte';
  import Status from '../../design-system/Status.svelte';
  import Textarea from '../../design-system/Textarea.svelte';
  import { errorMessage } from '../../errorMessage';
  const { pushNotificationService } = getServiceContext();

  export let token: Token;
  let title = '';
  let body = '';
  let type: PushNotificationType = 'NORMAL';
  let urlScheme = '';
  let 푸시쏘기 = false;
  let 나에게만 = true;

  const mutation = createMutation({
    mutationFn: () =>
      pushNotificationService.sendNotification({
        token,
        notification: {
          title,
          body,
          type,
          sendPush: 푸시쏘기,
          sendToMeOnly: 나에게만,
          urlScheme: urlScheme || undefined,
        },
      }),
  });

  $: isValid = token && title && body && !$mutation.isPending;

  let sentTarget = '';
  const onSubmit = () => {
    if (!isValid) return;
    sentTarget = 나에게만 ? '나에게만' : '전체 유저';
    $mutation.mutate();
  };

  $: deliveryLabel = 푸시쏘기 ? '보냄' : '보내지 않음';
</script>

<div class="page">
  <PageHeader title="푸시 보내기" />

  <form on:submit|preventDefault>
    <Input required label="제목" bind:value={title} placeholder="아아 마이크테스트" />

    <Textarea required label="본문" bind:value={body} rows={3} placeholder="붕어빵 먹고싶엉" />

    <div class="row">
      <Select
        required
        label="알림 타입"
        width="220px"
        bind:value={type}
        values={[
          { value: 'NORMAL', label: 'NORMAL' },
          { value: 'COURSEBOOK', label: 'COURSEBOOK' },
          { value: 'LECTURE_UPDATE', label: 'LECTURE_UPDATE' },
          { value: 'LECTURE_REMOVE', label: 'LECTURE_REMOVE' },
          { value: 'FRIEND', label: 'FRIEND' },
        ]}
      />
      <Input label="URL scheme" bind:value={urlScheme} />
    </div>

    <div>
      <Checkbox label="푸시 알림도 보내기" bind:checked={푸시쏘기} />
    </div>

    <fieldset>
      <legend class="field-label">받는 사람</legend>
      <label>
        <input type="radio" name="push-target" bind:group={나에게만} value={true} />
        나에게만
      </label>
      <label>
        <input type="radio" name="push-target" bind:group={나에게만} value={false} />
        전체 유저
      </label>
    </fieldset>

    <div>
      <ConfirmRequiredButton
        onConfirm={onSubmit}
        disabled={!isValid}
        loading={$mutation.isPending}
        variant={나에게만 ? 'primary' : 'danger-solid'}
        confirmTitle="전체 유저에게 보낼까요?"
        confirmMessage="모든 유저에게 전송됩니다."
        confirmLabel="전체 발송"
        skipConfirm={나에게만}
      >
        {나에게만 ? '나에게 보내기' : '전체 유저에게 보내기'}
        <dl slot="summary" class="kv">
          <dt>받는 사람</dt>
          <dd><Status tone="danger">전체 유저</Status></dd>
          <dt>푸시 알림</dt>
          <dd>{deliveryLabel}</dd>
          <dt>타입</dt>
          <dd>{type}</dd>
          <dt>제목</dt>
          <dd>{title}</dd>
          <dt>본문</dt>
          <dd class="pre">{body}</dd>
          {#if urlScheme}
            <dt>URL scheme</dt>
            <dd>{urlScheme}</dd>
          {/if}
        </dl>
      </ConfirmRequiredButton>
    </div>

    {#if $mutation.isSuccess}
      <Notice tone="success" title="발송 요청을 보냈습니다">
        받는 사람: {sentTarget}
      </Notice>
    {:else if $mutation.isError}
      <Notice tone="danger" title="보내지 못했습니다">
        {errorMessage($mutation.error) ?? '요청이 실패했습니다.'}
      </Notice>
    {/if}
  </form>
</div>

<style>
  form {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
    max-width: 560px;
  }

  .row {
    display: grid;
    grid-template-columns: max-content minmax(0, 1fr);
    gap: var(--space-4);
    align-items: start;
  }

  fieldset {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-1);
    min-width: 0;
    margin: 0;
    padding: 0;
    border: 0;
  }

  legend {
    margin-bottom: var(--space-1);
  }

  label {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    cursor: pointer;
  }

  input[type='radio'] {
    margin: 0;
    cursor: inherit;
  }

  .pre {
    white-space: pre-wrap;
  }
</style>
