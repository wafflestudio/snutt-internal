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
  import Textarea from '../../design-system/Textarea.svelte';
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

  $: targetLabel = 나에게만 ? '나에게만' : '전체 유저';
  $: deliveryLabel = 푸시쏘기 ? '보냄' : '보내지 않음';
  $: missing = [!title && '제목', !body && '본문'].filter(Boolean).join(', ');
</script>

<div class="page">
  <PageHeader
    title="푸시 보내기"
    description="앱 알림을 보냅니다. 전체 유저에게 보내기 전에 나에게만 보내 확인하세요."
  />

  <form class="layout" on:submit|preventDefault>
    <div class="fields">
      <fieldset class="target">
        <legend class="label">받는 사람</legend>
        <div class="options">
          <label class="option" class:checked={나에게만}>
            <input type="radio" name="push-target" bind:group={나에게만} value={true} />
            <span class="opt-title">나에게만</span>
            <span class="opt-desc">로그인한 관리자 계정으로만 보냅니다</span>
          </label>
          <label class="option danger" class:checked={!나에게만}>
            <input type="radio" name="push-target" bind:group={나에게만} value={false} />
            <span class="opt-title">전체 유저</span>
            <span class="opt-desc">SNUTT의 모든 유저에게 보냅니다</span>
          </label>
        </div>
      </fieldset>

      <Input required label="제목" bind:value={title} placeholder="예: 수강편람이 업데이트되었어요" />

      <Textarea
        required
        label="본문"
        bind:value={body}
        rows={3}
        placeholder="예: 2027-1학기 강의 정보를 확인해 보세요"
      />

      <div class="row">
        <Select
          required
          label="알림 타입"
          bind:value={type}
          values={[
            { value: 'NORMAL', label: 'NORMAL' },
            { value: 'COURSEBOOK', label: 'COURSEBOOK' },
            { value: 'LECTURE_UPDATE', label: 'LECTURE_UPDATE' },
            { value: 'LECTURE_REMOVE', label: 'LECTURE_REMOVE' },
            { value: 'FRIEND', label: 'FRIEND' },
          ]}
        />
        <Input label="URL scheme" bind:value={urlScheme} mono placeholder="선택 입력" />
      </div>

      <Checkbox label="푸시 알림도 보내기" bind:checked={푸시쏘기} type="checkbox" />
    </div>

    <aside class="summary-col" aria-label="발송 요약">
      <div class="summary-box" class:danger={!나에게만}>
        <div class="summary-head">
          <span class="label">발송 요약</span>
          <span class="target-tag" class:danger={!나에게만}>{targetLabel}</span>
        </div>
        <dl class="summary">
          <dt>받는 사람</dt>
          <dd class="strong">{targetLabel}</dd>
          <dt>푸시 알림</dt>
          <dd>{deliveryLabel}</dd>
          <dt>타입</dt>
          <dd class="mono">{type}</dd>
          <dt>제목</dt>
          <dd class:empty={!title}>{title || '비어 있음'}</dd>
          <dt>본문</dt>
          <dd class="pre" class:empty={!body}>{body || '비어 있음'}</dd>
          <dt>URL scheme</dt>
          <dd class="mono" class:empty={!urlScheme}>{urlScheme || '없음'}</dd>
        </dl>

        <ConfirmRequiredButton
          onConfirm={onSubmit}
          disabled={!isValid}
          loading={$mutation.isPending}
          block
          size="lg"
          variant={나에게만 ? 'primary' : 'danger-solid'}
          confirmTitle="전체 유저에게 보낼까요?"
          confirmMessage="모든 유저에게 전송됩니다."
          confirmLabel="전체 발송"
          skipConfirm={나에게만}
        >
          {나에게만 ? '나에게 보내기' : '전체 유저에게 보내기'}
          <dl slot="summary" class="summary in-popup">
            <dt>받는 사람</dt>
            <dd class="strong danger-text">전체 유저</dd>
            <dt>푸시 알림</dt>
            <dd>{deliveryLabel}</dd>
            <dt>타입</dt>
            <dd class="mono">{type}</dd>
            <dt>제목</dt>
            <dd>{title}</dd>
            <dt>본문</dt>
            <dd class="pre">{body}</dd>
            {#if urlScheme}
              <dt>URL scheme</dt>
              <dd class="mono">{urlScheme}</dd>
            {/if}
          </dl>
        </ConfirmRequiredButton>

        {#if missing}
          <p class="hint">{missing}을 입력하면 보낼 수 있습니다</p>
        {:else if !나에게만}
          <p class="hint">한 번 더 확인한 뒤 발송됩니다</p>
        {/if}
      </div>

      {#if $mutation.isSuccess}
        <Notice tone="success" title="발송 요청을 보냈습니다">
          받는 사람: {sentTarget}
        </Notice>
      {:else if $mutation.isError}
        <Notice tone="danger" title="보내지 못했습니다">
          {$mutation.error instanceof Error && $mutation.error.message
            ? $mutation.error.message
            : '요청이 실패했습니다.'} 입력값을 확인하고 다시 시도하세요.
        </Notice>
      {/if}
    </aside>
  </form>
</div>

<style>
  .layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 380px;
    gap: var(--space-8);
    align-items: start;
    margin-top: var(--space-6);
  }

  @media (max-width: 1080px) {
    .layout {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  .fields {
    display: flex;
    flex-direction: column;
    gap: var(--space-6);
    max-width: 640px;
  }

  .row {
    display: grid;
    grid-template-columns: 220px minmax(0, 1fr);
    gap: var(--space-4);
    align-items: start;
  }

  /* target picker */
  .target {
    margin: 0;
    padding: 0;
    border: 0;
    min-width: 0;
  }

  .target legend {
    margin-bottom: 6px;
    padding: 0;
  }

  .options {
    display: grid;
    grid-template-columns: 1fr 1fr;
    border: 1px solid var(--color-line);
    border-radius: var(--radius-lg);
    background: var(--color-panel);
    overflow: hidden;
  }

  .option {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: var(--space-3) var(--space-5);
    cursor: pointer;
    transition: background-color var(--dur-fast) var(--ease-out);
  }

  .option + .option {
    border-left: 1px dashed var(--color-line);
  }

  .option:hover {
    background: var(--color-panel-hover);
  }

  .option input {
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }

  .option:focus-within {
    outline: var(--focus-ring-width, 2px) solid var(--color-focus);
    outline-offset: -2px;
  }

  .opt-title {
    font-size: var(--text-lg);
    font-weight: var(--weight-semibold);
    color: var(--color-text-muted);
  }

  .opt-desc {
    font-size: var(--text-xs);
    color: var(--color-text-dim);
  }

  .option.checked {
    background: var(--color-panel-2);
    box-shadow: inset 0 -3px 0 var(--color-brand);
  }

  .option.checked .opt-title {
    color: var(--color-text);
  }

  .option.danger.checked {
    background: var(--color-danger-bg);
    box-shadow: inset 0 -3px 0 var(--color-danger);
  }

  .option.danger.checked .opt-title {
    color: var(--color-danger-ink);
  }

  /* summary */
  .summary-col {
    position: sticky;
    top: var(--space-6);
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .summary-box {
    display: flex;
    flex-direction: column;
    gap: var(--space-5);
    padding: var(--space-5);
    background: var(--color-panel);
    border: 1px solid var(--color-line);
    border-radius: var(--radius-lg);
    transition: border-color var(--dur) var(--ease-out);
  }

  .summary-box.danger {
    border-color: color-mix(in srgb, var(--color-danger) 60%, var(--color-line));
  }

  .summary-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: var(--space-3);
    border-bottom: 1px dashed var(--color-line);
  }

  .target-tag {
    padding: 3px var(--space-2);
    border: 1px solid var(--color-line);
    border-radius: var(--radius-sm);
    font-size: var(--text-xs);
    font-weight: var(--weight-semibold);
    color: var(--color-text-muted);
  }

  .target-tag.danger {
    border-color: var(--color-danger);
    background: var(--color-danger-bg);
    color: var(--color-danger-ink);
  }

  .summary {
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: var(--space-2) var(--space-3);
    margin: 0;
  }

  .summary dt {
    font-size: var(--text-2xs);
    font-weight: var(--weight-semibold);
    letter-spacing: var(--tracking-label);
    text-transform: uppercase;
    color: var(--color-text-dim);
    padding-top: 3px;
  }

  .summary dd {
    margin: 0;
    font-size: var(--text-sm);
    color: var(--color-text);
    overflow-wrap: anywhere;
  }

  .summary dd.strong {
    font-weight: var(--weight-semibold);
  }

  .summary dd.pre {
    white-space: pre-wrap;
  }

  .summary dd.empty {
    color: var(--color-text-dim);
  }

  .summary.in-popup {
    grid-template-columns: max-content minmax(0, 1fr);
  }

  .danger-text {
    color: var(--color-danger-ink);
  }

  .hint {
    margin-top: calc(var(--space-3) * -1);
    font-size: var(--text-xs);
    color: var(--color-text-dim);
    text-align: center;
  }
</style>
