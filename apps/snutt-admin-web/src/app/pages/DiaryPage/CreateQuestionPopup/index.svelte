<script lang="ts">
  import { createQuery, useQueryClient } from '@tanstack/svelte-query';

  import { type Token } from '../../../../entities/Auth';
  import ConfirmPopup from '../../../components/ConfirmPopup.svelte';
  import { getServiceContext } from '../../../contexts/ServiceContext';
  import Button from '../../../design-system/Button.svelte';
  import Checkbox from '../../../design-system/Checkbox.svelte';
  import Dialog from '../../../design-system/Dialog.svelte';
  import Input from '../../../design-system/Input.svelte';
  import Notice from '../../../design-system/Notice.svelte';
  import Textarea from '../../../design-system/Textarea.svelte';
  import { errorMessage } from '../../../errorMessage';

  export let token: Token;
  export let onClose: () => void;

  const { diaryService } = getServiceContext();
  const queryClient = useQueryClient();

  let question = '';
  let shortQuestion = '';
  let answers = '';
  let shortAnswers = '';
  let targetDailyClassTypes: Record<string, boolean> = {};
  let submitError = '';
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

  // 빈 줄은 답변으로 치지 않는다
  const toLines = (text: string) =>
    text
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line !== '');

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
    submitError = '';
    if (!question.trim() || !shortQuestion.trim() || !answers.trim() || !shortAnswers.trim()) return;
    isConfirmOpen = true;
  };

  const onClickCreate = async () => {
    isConfirmOpen = false;
    submitting = true;
    try {
      await diaryService.createQuestion(
        {
          question: question.trim(),
          shortQuestion: shortQuestion.trim(),
          answers: answerLines,
          shortAnswers: shortAnswerLines,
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
      submitError = errorMessage(err) ?? '요청이 실패했습니다.';
    } finally {
      submitting = false;
    }
  };
</script>

<Dialog title="질문 추가" {onClose} busy={submitting} width="640px" on:submit={onClickReview}>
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
      hint="한 줄에 하나씩, {answerLines.length}개"
      error={answersError}
      bind:value={answers}
    />
    <Textarea
      required
      rows="5"
      label="짧은 답변"
      placeholder={'좋음\n보통\n별로'}
      hint="답변 보기와 같은 순서로, {shortAnswerLines.length}개"
      error={shortAnswersError}
      bind:value={shortAnswers}
    />
  </div>

  {#if countMismatch}
    <Notice tone="warning" title="답변 보기와 짧은 답변의 줄 수가 다릅니다">
      답변 보기 {answerLines.length}개, 짧은 답변 {shortAnswerLines.length}개입니다. 같은 줄끼리 짝이 됩니다.
    </Notice>
  {/if}

  <fieldset>
    <legend class="field-label">대상 수업 유형</legend>
    {#if $dailyClassTypesQuery.isLoading}
      <p class="muted">수업 유형을 불러오는 중입니다.</p>
    {:else if $dailyClassTypesQuery.isError}
      <p class="field-error">
        수업 유형을 불러오지 못했습니다.
        <Button type="button" variant="ghost" on:click={() => $dailyClassTypesQuery.refetch()}>다시 시도</Button>
      </p>
    {:else if $dailyClassTypesQuery.data && $dailyClassTypesQuery.data.length === 0}
      <p class="muted">활성 수업 유형이 없습니다. Daily Class Type에서 먼저 추가하세요.</p>
    {:else if $dailyClassTypesQuery.data}
      <div class="checks">
        {#each $dailyClassTypesQuery.data as dailyClassType (dailyClassType.id)}
          <Checkbox label={dailyClassType.name} bind:checked={targetDailyClassTypes[dailyClassType.name]} />
        {/each}
      </div>
    {/if}
  </fieldset>

  {#if submitError}
    <Notice tone="danger" title="질문을 추가하지 못했습니다">{submitError}</Notice>
  {/if}

  <svelte:fragment slot="footer">
    <Button type="button" variant="third" on:click={onClose} disabled={submitting}>취소</Button>
    <Button type="submit" loading={submitting}>내용 확인</Button>
  </svelte:fragment>
</Dialog>

<ConfirmPopup
  bind:isOpen={isConfirmOpen}
  title="이 질문을 강의일기장에 추가할까요?"
  description="확인하면 질문이 등록됩니다."
  confirmLabel="질문 추가"
  cancelLabel="돌아가서 수정"
  onConfirm={onClickCreate}
>
  <dl class="kv">
    <dt>질문</dt>
    <dd>{question.trim()}</dd>
    <dt>짧은 질문</dt>
    <dd>{shortQuestion.trim()}</dd>
    <dt>답변</dt>
    <dd>
      <ol>
        {#each answerLines as answer, i}
          <li>
            {answer}
            {#if shortAnswerLines[i]}
              <span class="muted">({shortAnswerLines[i]})</span>
            {/if}
          </li>
        {/each}
      </ol>
    </dd>
    <dt>대상</dt>
    <dd>{selectedTypes.join(', ') || '선택 안 함'}</dd>
  </dl>
</ConfirmPopup>

<style>
  .row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--space-4);
    align-items: start;
  }

  fieldset {
    min-width: 0;
    margin: 0;
    padding: 0;
    border: 0;
  }

  legend {
    margin-bottom: var(--space-1);
  }

  .checks {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2) var(--space-4);
  }

  ol {
    margin: 0;
    padding-left: 1.5em;
  }

  @media (max-width: 640px) {
    .row {
      grid-template-columns: 1fr;
    }
  }
</style>
