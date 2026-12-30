<script lang="ts">
  import { createQuery, useQueryClient } from '@tanstack/svelte-query';

  import type { Token } from '../../../entities/Auth';
  import type { DailyClassType } from '../../../entities/Diary';
  import ConfirmRequiredButton from '../../components/ConfirmRequiredButton.svelte';
  import { getServiceContext } from '../../contexts/ServiceContext';
  import Button from '../../design-system/Button.svelte';
  import DataTable from '../../design-system/DataTable.svelte';
  import Notice from '../../design-system/Notice.svelte';
  import PageHeader from '../../design-system/PageHeader.svelte';
  import Status from '../../design-system/Status.svelte';
  import { errorMessage } from '../../errorMessage';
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

  let deleteError = '';

  const onClickDelete = async (id: string) => {
    deleteError = '';
    try {
      await diaryService.deleteQuestion(id, token);
      queryClient.invalidateQueries({ queryKey: ['diaryService'] });
    } catch (err) {
      deleteError = errorMessage(err) ?? '요청이 실패했습니다.';
    }
  };

  $: questions = $questionsQuery.data ?? [];
  $: typeMap = $dailyClassTypesQeury.data;
</script>

<div class="page">
  <PageHeader title="강의일기장 질문">
    <svelte:fragment slot="actions">
      <Button on:click={() => (isCreateQuestionOpen = true)}>질문 추가</Button>
    </svelte:fragment>
  </PageHeader>

  {#if deleteError}
    <Notice tone="danger" title="삭제하지 못했습니다">{deleteError}</Notice>
  {/if}

  <DataTable
    caption="강의일기장 질문 목록"
    columns={5}
    loading={$questionsQuery.isLoading}
    error={$questionsQuery.error}
    onRetry={() => $questionsQuery.refetch()}
    empty={$questionsQuery.isSuccess && questions.length === 0}
    emptyText="등록된 질문이 없습니다."
  >
    <svelte:fragment slot="head">
      <th scope="col">질문</th>
      <th scope="col">답변 보기</th>
      <th scope="col">대상 수업 유형</th>
      <th scope="col">상태</th>
      <th scope="col" class="actions"><span class="visually-hidden">작업</span></th>
    </svelte:fragment>
    {#each questions as question (question.id)}
      <tr>
        <td>
          <div>{question.question}</div>
          <div class="muted">짧은 질문: {question.shortQuestion}</div>
          <div class="muted question-id">{question.id}</div>
        </td>
        <td>
          <ol>
            {#each question.answers as answer, i}
              <li>
                {answer}
                {#if question.shortAnswers[i] && question.shortAnswers[i] !== answer}
                  <span class="muted">({question.shortAnswers[i]})</span>
                {/if}
              </li>
            {/each}
          </ol>
        </td>
        <td>
          {#if typeMap}
            {question.targetDailyClassTypeIds.map((typeId) => typeMap?.[typeId]?.name ?? typeId).join(', ') || '-'}
          {:else if $dailyClassTypesQeury.isError}
            <span class="muted">유형을 불러오지 못했습니다</span>
          {:else}
            <span class="muted">불러오는 중</span>
          {/if}
        </td>
        <td>
          <Status tone={question.active ? 'default' : 'muted'}>{question.active ? '활성' : '비활성'}</Status>
        </td>
        <td class="actions">
          <ConfirmRequiredButton
            variant="danger"
            confirmTitle="이 질문을 삭제할까요?"
            confirmMessage="이 작업은 되돌릴 수 없습니다."
            confirmLabel="질문 삭제"
            onConfirm={() => onClickDelete(question.id)}
          >
            삭제
            <dl slot="summary" class="kv">
              <dt>질문</dt>
              <dd>{question.question}</dd>
              <dt>답변</dt>
              <dd>{question.answers.length}개</dd>
              <dt>ID</dt>
              <dd>{question.id}</dd>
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
  .question-id {
    font-size: var(--text-xs);
  }

  ol {
    margin: 0;
    padding-left: 1.5em;
  }
</style>
