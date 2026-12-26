<script lang="ts">
  import { createQuery, useQueryClient } from '@tanstack/svelte-query';

  import type { Token } from '../../../entities/Auth';
  import type { DailyClassType } from '../../../entities/Diary';
  import ConfirmRequiredButton from '../../components/ConfirmRequiredButton.svelte';
  import { getServiceContext } from '../../contexts/ServiceContext';
  import Badge from '../../design-system/Badge.svelte';
  import Button from '../../design-system/Button.svelte';
  import DataTable from '../../design-system/DataTable.svelte';
  import PageHeader from '../../design-system/PageHeader.svelte';
  import StatusCell from '../../design-system/StatusCell.svelte';
  import CreateQuestionPopup from './CreateQuestionPopup/index.svelte';

  export let token: Token;

  const { diaryService } = getServiceContext();
  const queryClient = useQueryClient();

  let isCreateQuestionOpen = false;

  $: questionsQuery = createQuery({
    queryKey: ['diaryService', 'getQuestions', token],
    queryFn: () => diaryService.getQuestions(token),
  });

  $: dailyClassTypesQeury = createQuery({
    queryKey: ['diaryService', 'getDailyClassTypeMap', token],
    queryFn: () =>
      diaryService.getDailyClassTypes(token).then((dailyClassTypes) => {
        return dailyClassTypes.reduce(
          (dailyClassTypeMap, dailyClassType) => {
            dailyClassTypeMap[dailyClassType.id] = dailyClassType;
            return dailyClassTypeMap;
          },
          {} as Record<string, DailyClassType>,
        );
      }),
  });

  const onClickDelete = async (id: string) => {
    try {
      await diaryService.deleteQuestion(id, token);
      queryClient.invalidateQueries({ queryKey: ['diaryService'] });
    } catch (err) {}
  };

  $: questions = $questionsQuery.data ?? [];
  $: activeCount = questions.filter((q) => q.active).length;
  $: typeMap = $dailyClassTypesQeury.data;
</script>

<div class="page">
  <PageHeader title="강의일기장 질문" description="강의일기장 질문과 대상 수업 유형을 관리합니다.">
    <svelte:fragment slot="actions">
      <Button on:click={() => (isCreateQuestionOpen = true)}>질문 추가</Button>
    </svelte:fragment>
  </PageHeader>

  <div class="board-meta">
    {#if $questionsQuery.isSuccess}
      <span class="count">{questions.length}개 질문</span>
      <span class="legend">활성 {activeCount} · 비활성 {questions.length - activeCount}</span>
    {/if}
  </div>

  <DataTable
    caption="강의일기장 질문 목록"
    columns={5}
    loading={$questionsQuery.isLoading}
    error={$questionsQuery.error}
    onRetry={() => $questionsQuery.refetch()}
    empty={$questionsQuery.isSuccess && questions.length === 0}
    emptyTitle="등록된 질문이 없습니다"
    emptyDescription="‘질문 추가’로 질문과 답변 보기를 등록하세요."
  >
    <svelte:fragment slot="head">
      <th scope="col" class="col-status">상태</th>
      <th scope="col">질문</th>
      <th scope="col">답변 보기</th>
      <th scope="col" class="col-types">대상 수업 유형</th>
      <th scope="col" class="actions">작업</th>
    </svelte:fragment>
    {#each questions as question (question.id)}
      <tr class:is-muted={!question.active}>
        <td>
          {#if question.active}
            <StatusCell variant="ok">활성</StatusCell>
          {:else}
            <StatusCell variant="mute">비활성</StatusCell>
          {/if}
        </td>
        <td class="q-cell">
          <span class="q">{question.question}</span>
          <span class="q-short"><span class="tag">짧게</span>{question.shortQuestion}</span>
          <span class="sub mono">{question.id}</span>
        </td>
        <td class="a-cell">
          <ol class="answers">
            {#each question.answers as answer, i}
              <li>
                <span class="answer">{answer}</span>
                {#if question.shortAnswers[i] && question.shortAnswers[i] !== answer}<span class="answer-short"
                    >{question.shortAnswers[i]}</span
                  >{/if}
              </li>
            {/each}
          </ol>
        </td>
        <td>
          {#if typeMap}
            <span class="types">
              {#each question.targetDailyClassTypeIds as typeId}
                <Badge>{typeMap[typeId]?.name ?? typeId}</Badge>
              {:else}
                <span class="dim">없음</span>
              {/each}
            </span>
          {:else if $dailyClassTypesQeury.isError}
            <span class="dim">유형을 불러오지 못했습니다</span>
          {:else}
            <span class="dim">불러오는 중</span>
          {/if}
        </td>
        <td class="actions">
          <ConfirmRequiredButton
            size="sm"
            variant="danger"
            confirmTitle="이 질문을 삭제할까요?"
            confirmMessage="이 작업은 되돌릴 수 없습니다."
            confirmLabel="질문 삭제"
            onConfirm={() => onClickDelete(question.id)}
          >
            삭제
            <dl slot="summary" class="target">
              <dt>질문</dt>
              <dd>{question.question}</dd>
              <dt>답변</dt>
              <dd>{question.answers.length}개</dd>
              <dt>ID</dt>
              <dd class="mono">{question.id}</dd>
            </dl>
          </ConfirmRequiredButton>
        </td>
      </tr>
    {/each}
  </DataTable>

  {#if isCreateQuestionOpen}
    <CreateQuestionPopup {token} onClose={() => (isCreateQuestionOpen = false)} />
  {/if}
</div>

<style>
  .col-status {
    width: 120px;
  }

  .col-types {
    width: 200px;
  }

  td.q-cell,
  td.a-cell {
    padding-top: var(--space-3);
    padding-bottom: var(--space-3);
  }

  .q {
    display: block;
    font-size: var(--text-md);
    font-weight: var(--weight-semibold);
    line-height: var(--leading-tight);
  }

  .q-short {
    display: flex;
    align-items: baseline;
    gap: var(--space-2);
    margin-top: var(--space-1);
    color: var(--color-text-muted);
  }

  .tag {
    flex: none;
    font-size: var(--text-2xs);
    font-weight: var(--weight-semibold);
    letter-spacing: var(--tracking-label);
    color: var(--color-text-dim);
  }

  .sub {
    display: block;
    margin-top: var(--space-1);
    font-size: var(--text-xs);
    color: var(--color-text-dim);
  }

  .answers {
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin: 0;
    padding: 0;
    list-style: none;
    counter-reset: answer;
  }

  .answers li {
    display: flex;
    align-items: baseline;
    gap: var(--space-2);
    counter-increment: answer;
  }

  .answers li::before {
    content: counter(answer);
    flex: none;
    width: 1.5em;
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--color-text-dim);
  }

  .answer-short {
    font-size: var(--text-xs);
    color: var(--color-text-dim);
  }

  .answer-short::before {
    content: '/ ';
  }

  .types {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-1);
  }

  .target {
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

  dd.mono {
    font-size: var(--text-xs);
    line-height: 1.9;
  }
</style>
