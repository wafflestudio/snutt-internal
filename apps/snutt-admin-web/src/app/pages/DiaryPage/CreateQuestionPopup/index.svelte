<script lang="ts">
  import { createQuery, useQueryClient } from '@tanstack/svelte-query';
  import { onMount } from 'svelte';

  import { type Token } from '../../../../entities/Auth';
  import ConfirmPopup from '../../../components/ConfirmPopup.svelte';
  import { getServiceContext } from '../../../contexts/ServiceContext';
  import Badge from '../../../design-system/Badge.svelte';
  import Button from '../../../design-system/Button.svelte';
  import Checkbox from '../../../design-system/Checkbox.svelte';
  import Icon from '../../../design-system/Icon.svelte';
  import Input from '../../../design-system/Input.svelte';
  import Notice from '../../../design-system/Notice.svelte';
  import Textarea from '../../../design-system/Textarea.svelte';

  export let token: Token;
  export let onClose: () => void;

  const { diaryService } = getServiceContext();
  const queryClient = useQueryClient();

  let dialog: HTMLDialogElement | undefined;
  let question = '';
  let shortQuestion = '';
  let answers = '';
  let shortAnswers = '';
  let targetDailyClassTypes: Record<string, boolean> = {};
  let errorMessage = '';
  let attempted = false;
  let isConfirmOpen = false;
  let submitting = false;

  $: dailyClassTypesQuery = createQuery({
    queryKey: ['diaryService', 'getDailyClassTypes', token],
    queryFn: () =>
      diaryService
        .getDailyClassTypes(token)
        .then((dailyClassTypes) => dailyClassTypes.filter((dailyClassType) => dailyClassType.active)),
  });

  // same transform as the request below, for the counters and the review summary
  const toLines = (text: string) => text.split('\n').map((line) => line.trim());

  $: answerLines = toLines(answers);
  $: shortAnswerLines = toLines(shortAnswers);
  $: selectedTypes = Object.entries(targetDailyClassTypes)
    .filter(([, value]) => value)
    .map(([key]) => key);
  $: countMismatch =
    answers.trim() !== '' && shortAnswers.trim() !== '' && answerLines.length !== shortAnswerLines.length;

  $: questionError = attempted && !question.trim() ? '질문을 입력하세요.' : undefined;
  $: shortQuestionError = attempted && !shortQuestion.trim() ? '짧은 질문을 입력하세요.' : undefined;
  $: answersError = attempted && !answers.trim() ? '답변 보기를 한 줄에 하나씩 입력하세요.' : undefined;
  $: shortAnswersError = attempted && !shortAnswers.trim() ? '짧은 답변을 한 줄에 하나씩 입력하세요.' : undefined;

  const onClickReview = () => {
    attempted = true;
    errorMessage = '';
    if (!question.trim() || !shortQuestion.trim() || !answers.trim() || !shortAnswers.trim()) return;
    isConfirmOpen = true;
  };

  const onClickCreate = async () => {
    isConfirmOpen = false;
    submitting = true;
    try {
      await diaryService.createQuestion(
        {
          question,
          shortQuestion,
          answers: answers.split('\n').map((answer) => answer.trim()),
          shortAnswers: shortAnswers.split('\n').map((answer) => answer.trim()),
          targetDailyClassTypes: Object.entries(targetDailyClassTypes)
            .filter(([, value]) => value)
            .map(([key]) => key),
          active: true,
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

<dialog
  bind:this={dialog}
  class="create"
  aria-labelledby="create-question-title"
  on:cancel={onCancel}
  on:close={onClose}
>
  <form class="panel" on:submit|preventDefault={onClickReview} novalidate>
    <header class="head">
      <div>
        <h2 id="create-question-title">질문 추가</h2>
        <p class="desc">다음 단계에서 내용을 한 번 더 확인합니다.</p>
      </div>
      <button type="button" class="close" aria-label="닫기" on:click={onClose} disabled={submitting}>
        <Icon name="close" size={18} />
      </button>
    </header>

    <div class="body">
      <div class="row">
        <Input
          required
          type="text"
          label="질문"
          placeholder="예: 오늘 수업은 어땠나요?"
          error={questionError}
          bind:value={question}
        />
        <Input
          required
          type="text"
          label="짧은 질문"
          placeholder="예: 수업 만족도"
          error={shortQuestionError}
          bind:value={shortQuestion}
        />
      </div>

      <div class="row">
        <Textarea
          required
          rows="5"
          label="답변 보기"
          placeholder={'좋았어요\n보통이에요\n별로였어요'}
          hint="한 줄에 하나씩 · {answers.trim() ? answerLines.length : 0}개"
          error={answersError}
          bind:value={answers}
        />
        <Textarea
          required
          rows="5"
          label="짧은 답변"
          placeholder={'좋음\n보통\n별로'}
          hint="답변 보기와 같은 순서로 · {shortAnswers.trim() ? shortAnswerLines.length : 0}개"
          error={shortAnswersError}
          bind:value={shortAnswers}
        />
      </div>

      {#if countMismatch}
        <Notice tone="warning" title="답변 보기와 짧은 답변의 줄 수가 다릅니다">
          답변 보기 {answerLines.length}개, 짧은 답변 {shortAnswerLines.length}개입니다. 같은 줄끼리 짝이 됩니다.
        </Notice>
      {/if}

      <fieldset class="types">
        <legend class="field-label">대상 수업 유형</legend>
        {#if $dailyClassTypesQuery.isLoading}
          <p class="types-state">수업 유형을 불러오는 중입니다.</p>
        {:else if $dailyClassTypesQuery.isError}
          <p class="types-state error">
            수업 유형을 불러오지 못했습니다.
            <button type="button" class="text-link" on:click={() => $dailyClassTypesQuery.refetch()}>다시 시도</button>
          </p>
        {:else if $dailyClassTypesQuery.data && $dailyClassTypesQuery.data.length === 0}
          <p class="types-state">활성 수업 유형이 없습니다. Daily Class Type에서 먼저 추가하세요.</p>
        {:else if $dailyClassTypesQuery.data}
          <div class="checks">
            {#each $dailyClassTypesQuery.data as dailyClassType (dailyClassType.id)}
              <Checkbox
                label={dailyClassType.name}
                bind:checked={targetDailyClassTypes[dailyClassType.name]}
                type="checkbox"
              />
            {/each}
          </div>
        {/if}
      </fieldset>
    </div>

    {#if errorMessage}
      <Notice tone="danger" title="질문을 추가하지 못했습니다">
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
  title="이 질문을 강의일기장에 추가할까요?"
  description="확인하면 질문이 등록됩니다."
  confirmLabel="질문 추가"
  cancelLabel="돌아가서 수정"
  onConfirm={onClickCreate}
>
  <dl class="summary">
    <dt>질문</dt>
    <dd>{question}<span class="summary-short">{shortQuestion}</span></dd>
    <dt>답변</dt>
    <dd>
      <ol class="pairs">
        {#each answerLines as answer, i}
          <li>
            {answer}{#if shortAnswerLines[i]}<span class="summary-short">{shortAnswerLines[i]}</span>{/if}
          </li>
        {/each}
      </ol>
    </dd>
    <dt>대상</dt>
    <dd>
      {#if selectedTypes.length > 0}
        <span class="badges"
          >{#each selectedTypes as type}<Badge>{type}</Badge>{/each}</span
        >
      {:else}
        <span class="none">선택 안 함</span>
      {/if}
    </dd>
  </dl>
</ConfirmPopup>

<style>
  dialog.create {
    width: min(760px, calc(100vw - 32px));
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
    display: flex;
    flex-direction: column;
    gap: var(--space-5);
  }

  .row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--space-4);
    align-items: start;
  }

  .types {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    margin: 0;
    padding: var(--space-4);
    border: 1px dashed var(--color-line);
    border-radius: var(--radius-md);
  }

  .field-label {
    padding: 0 var(--space-1);
    font-size: var(--text-2xs);
    font-weight: var(--weight-semibold);
    letter-spacing: var(--tracking-label);
    text-transform: uppercase;
    color: var(--color-text-dim);
  }

  .checks {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: var(--space-2) var(--space-4);
  }

  .types-state {
    font-size: var(--text-xs);
    color: var(--color-text-dim);
  }

  .types-state {
    font-size: var(--text-sm);
  }

  .types-state.error {
    color: var(--color-danger-ink);
  }

  .text-link {
    margin-left: var(--space-2);
    padding: 0;
    border: 0;
    background: none;
    font: inherit;
    cursor: pointer;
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
    gap: var(--space-2) var(--space-3);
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
    word-break: break-word;
  }

  .summary-short {
    margin-left: var(--space-2);
    font-size: var(--text-xs);
    color: var(--color-text-dim);
  }

  .summary-short::before {
    content: '/ ';
  }

  .pairs {
    margin: 0;
    padding-left: 1.4em;
  }

  .pairs li::marker {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--color-text-dim);
  }

  .badges {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-1);
  }

  .none {
    color: var(--color-text-dim);
  }

  @media (max-width: 640px) {
    .row {
      grid-template-columns: 1fr;
    }
  }
</style>
