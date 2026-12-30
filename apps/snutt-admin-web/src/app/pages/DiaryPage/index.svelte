<script lang="ts">
  import { createQuery, useQueryClient } from '@tanstack/svelte-query';

  import type { Token } from '../../../entities/Auth';
  import type { DailyClassType } from '../../../entities/Diary';
  import ConfirmRequiredButton from '../../components/ConfirmRequiredButton.svelte';
  import { getServiceContext } from '../../contexts/ServiceContext';
  import Button from '../../design-system/Button.svelte';
  import ExpandRow from '../../design-system/ExpandRow.svelte';
  import ListState from '../../design-system/ListState.svelte';
  import Notice from '../../design-system/Notice.svelte';
  import PageHeader from '../../design-system/PageHeader.svelte';
  import Segment from '../../design-system/Segment.svelte';
  import Select from '../../design-system/Select.svelte';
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

  let status: 'active' | 'inactive' | 'all' = 'active';
  let typeId = '';

  // 질문이 많아서 수업 유형으로 먼저 거르고, 상태별 개수는 거른 결과로 센다
  $: ofType = typeId ? questions.filter((q) => q.targetDailyClassTypeIds.includes(typeId)) : questions;
  $: activeCount = ofType.filter((q) => q.active).length;
  $: shown = status === 'all' ? ofType : ofType.filter((q) => q.active === (status === 'active'));
  $: usedTypeIds = [...new Set(questions.flatMap((q) => q.targetDailyClassTypeIds))];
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

  {#if questions.length > 0}
    <div class="filters">
      <Segment
        label="상태"
        bind:value={status}
        options={[
          { value: 'active', label: `활성 ${activeCount}` },
          { value: 'inactive', label: `비활성 ${ofType.length - activeCount}` },
          { value: 'all', label: `전체 ${ofType.length}` },
        ]}
      />
      <Select
        label="대상 수업 유형"
        width="200px"
        bind:value={typeId}
        values={[
          { value: '', label: '모든 유형' },
          ...usedTypeIds.map((id) => ({ value: id, label: typeMap?.[id]?.name ?? id })),
        ]}
      />
    </div>
  {/if}

  <ListState
    loading={$questionsQuery.isLoading}
    error={$questionsQuery.error}
    onRetry={() => $questionsQuery.refetch()}
    empty={$questionsQuery.isSuccess && shown.length === 0}
    emptyText={questions.length === 0 ? '등록된 질문이 없습니다.' : '조건에 맞는 질문이 없습니다.'}
  >
    <ul class="rows">
      {#each shown as question (question.id)}
        {@const types = question.targetDailyClassTypeIds.map((id) => typeMap?.[id]?.name ?? id).join(', ')}
        <ExpandRow columns="minmax(0, 5fr) minmax(0, 4fr) minmax(0, 2fr)">
          <svelte:fragment slot="summary">
            <span class="question" class:muted={!question.active}>{question.question}</span>
            <span class="brief">{question.answers.join(', ')}</span>
            <span class="brief">
              {#if typeMap}
                {types || '-'}
              {:else if $dailyClassTypesQeury.isError}
                불러오지 못함
              {:else}
                불러오는 중
              {/if}
            </span>
          </svelte:fragment>
          <div class="detail">
            <dl class="kv">
              <dt>짧은 질문</dt>
              <dd>{question.shortQuestion}</dd>
              <dt>답변 보기</dt>
              <dd>
                <ol>
                  {#each question.answers as answer, i}
                    <li>
                      {answer}
                      {#if question.shortAnswers[i] && question.shortAnswers[i] !== answer}
                        <span class="muted">{question.shortAnswers[i]}</span>
                      {/if}
                    </li>
                  {/each}
                </ol>
              </dd>
              <dt>대상 수업 유형</dt>
              <dd>{types || '없음'}</dd>
              <dt>상태</dt>
              <dd>
                <Status tone={question.active ? 'default' : 'muted'}>{question.active ? '활성' : '비활성'}</Status>
              </dd>
              <dt>ID</dt>
              <dd>{question.id}</dd>
            </dl>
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
          </div>
        </ExpandRow>
      {/each}
    </ul>
  </ListState>

  {#if isCreateQuestionOpen}
    <CreateQuestionPopup {token} onClose={() => (isCreateQuestionOpen = false)} />
  {/if}
</div>

<style>
  .filters {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    gap: var(--space-4) var(--space-5);
    margin-bottom: var(--space-5);
  }

  .question {
    font-weight: var(--weight-semibold);
  }

  .detail {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: var(--space-5);
  }

  ol {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  ol .muted {
    margin-left: var(--space-1);
    font-size: var(--text-sm);
  }
</style>
