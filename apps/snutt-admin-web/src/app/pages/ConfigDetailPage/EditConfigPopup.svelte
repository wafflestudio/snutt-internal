<script lang="ts">
  import { useQueryClient } from '@tanstack/svelte-query';
  import { onMount } from 'svelte';

  import type { Token } from '../../../entities/Auth';
  import type { AdminConfig, AdminConfigUpdate } from '../../../entities/Config';
  import ConfirmPopup from '../../components/ConfirmPopup.svelte';
  import { getServiceContext } from '../../contexts/ServiceContext';
  import Button from '../../design-system/Button.svelte';
  import Icon from '../../design-system/Icon.svelte';
  import Input from '../../design-system/Input.svelte';
  import Notice from '../../design-system/Notice.svelte';
  import Textarea from '../../design-system/Textarea.svelte';
  import { errorMessage } from '../../errorMessage';
  import { isSameJson, parseValue, versionError, versionRangeError } from './configForm';

  export let token: Token;
  export let configName: string;
  /** snapshot of the row being edited */
  export let config: AdminConfig;
  export let onClose: () => void;
  export let onSaved: (saved: { config: AdminConfig; matches: boolean }) => void;

  const { configService } = getServiceContext();
  const queryClient = useQueryClient();

  const pretty = (value: unknown) => JSON.stringify(value, null, 2);

  let dialog: HTMLDialogElement | undefined;
  let valueText = pretty(config.value);
  let minVersion = config.minVersion ?? '';
  let maxVersion = config.maxVersion ?? '';
  let isConfirmOpen = false;
  let submitting = false;
  let submitError = '';

  $: parsed = parseValue(valueText, config.value);
  $: valueError = parsed.ok ? undefined : parsed.error;
  $: minError = versionError(minVersion);
  $: maxError = versionError(maxVersion) ?? versionRangeError(minVersion, maxVersion);

  $: update = {
    osType: config.osType,
    value: parsed.ok ? parsed.value : config.value,
    minVersion: minVersion.trim() || null,
    maxVersion: maxVersion.trim() || null,
  } satisfies AdminConfigUpdate;

  $: valueChanged = !isSameJson(update.value, config.value);
  $: versionChanged = update.minVersion !== config.minVersion || update.maxVersion !== config.maxVersion;
  $: isValid = !valueError && !minError && !maxError;
  $: isDirty = !isValid || valueChanged || versionChanged;

  const range = (c: Pick<AdminConfig, 'minVersion' | 'maxVersion'>) =>
    `${c.minVersion ?? '처음'} ~ ${c.maxVersion ?? '끝'}`;

  const onClickReview = () => {
    submitError = '';
    if (!isValid || !isDirty || submitting) return;
    isConfirmOpen = true;
  };

  const onClickSave = async () => {
    isConfirmOpen = false;
    submitting = true;
    try {
      const saved = await configService.updateAdminConfig({ configName, configId: config.id, update, token });
      const matches =
        isSameJson(saved.value, update.value) &&
        saved.minVersion === update.minVersion &&
        saved.maxVersion === update.maxVersion;
      await queryClient.invalidateQueries({ queryKey: ['configs'] });
      onSaved({ config: saved, matches });
    } catch (err) {
      submitError = errorMessage(err) ?? '요청이 실패했습니다.';
    } finally {
      submitting = false;
    }
  };

  const onCancel = (e: Event) => {
    if (submitting) e.preventDefault();
  };

  onMount(() => dialog?.showModal());
</script>

<dialog bind:this={dialog} class="edit" aria-labelledby="edit-config-title" on:cancel={onCancel} on:close={onClose}>
  <form class="panel" on:submit|preventDefault={onClickReview} novalidate>
    <header class="head">
      <div>
        <h2 id="edit-config-title">컨피그 수정</h2>
        <p class="desc"><span class="mono">{configName}</span> · {config.osType} · 조건 ID {config.id}</p>
      </div>
      <button type="button" class="close" aria-label="닫기" on:click={onClose} disabled={submitting}>
        <Icon name="close" size={18} />
      </button>
    </header>

    <div class="versions">
      <Input
        label="최소 버전"
        mono
        autocomplete="off"
        placeholder="제한 없음"
        error={minError}
        disabled={submitting}
        bind:value={minVersion}
      />
      <Input
        label="최대 버전"
        mono
        autocomplete="off"
        placeholder="제한 없음"
        error={maxError}
        disabled={submitting}
        bind:value={maxVersion}
      />
    </div>

    <Textarea
      required
      label="값 (JSON)"
      mono
      rows={14}
      spellcheck="false"
      error={valueError}
      disabled={submitting}
      bind:value={valueText}
    />

    {#if submitError}
      <Notice tone="danger" title="저장하지 못했습니다">{submitError}</Notice>
    {/if}

    <footer class="buttons">
      <span class="state" class:changed={isDirty}>{isDirty ? '저장하지 않은 변경이 있습니다' : '변경 없음'}</span>
      <Button type="button" variant="third" on:click={onClose} disabled={submitting}>취소</Button>
      <Button type="submit" loading={submitting} disabled={!isValid || !isDirty}>변경 내용 확인</Button>
    </footer>
  </form>
</dialog>

<ConfirmPopup
  bind:isOpen={isConfirmOpen}
  tone="danger"
  title="이 내용으로 저장할까요?"
  description="{config.osType} 항목 하나만 바뀝니다. 다른 OS 항목은 그대로입니다."
  confirmLabel="저장"
  cancelLabel="돌아가서 수정"
  onConfirm={onClickSave}
>
  <dl class="summary">
    <dt>컨피그</dt>
    <dd class="mono">{configName}</dd>
    <dt>OS · ID</dt>
    <dd>{config.osType} · <span class="mono">{config.id}</span></dd>
    <dt>버전</dt>
    <dd class="mono">
      {#if versionChanged}
        <span class="before">{range(config)}</span>
        <span class="after">{range(update)}</span>
      {:else}
        {range(config)}
      {/if}
    </dd>
    <dt>값</dt>
    <dd>
      {#if valueChanged}
        <span class="cap">변경 전</span>
        <pre>{pretty(config.value)}</pre>
        <span class="cap">변경 후</span>
        <pre class="after-value">{pretty(update.value)}</pre>
      {:else}
        변경 없음
      {/if}
    </dd>
  </dl>
</ConfirmPopup>

<style>
  dialog.edit {
    width: min(720px, calc(100vw - 32px));
    max-height: calc(100vh - 48px);
    padding: 0;
    border: 1px solid var(--color-line);
    border-radius: var(--radius-lg);
    background: var(--color-panel);
    color: var(--color-text);
    box-shadow: var(--shadow-pop);
  }

  dialog.edit::backdrop {
    background: var(--color-overlay);
  }

  .panel {
    display: flex;
    flex-direction: column;
    gap: var(--space-5);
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
    word-break: break-all;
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
  }

  .close:hover:not(:disabled) {
    background: var(--color-panel-hover);
    color: var(--color-text);
  }

  .close:focus-visible {
    outline: var(--focus-ring-width) solid var(--color-focus);
    outline-offset: var(--focus-ring-offset);
  }

  .versions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--space-4);
  }

  .buttons {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
    gap: var(--space-2);
    padding-top: var(--space-5);
    border-top: 1px dashed var(--color-line);
  }

  .state {
    margin-right: auto;
    font-size: var(--text-sm);
    color: var(--color-text-dim);
  }

  .state.changed {
    color: var(--color-attention-ink);
  }

  .summary {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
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
    word-break: break-all;
  }

  .before,
  .after {
    display: block;
  }

  .before {
    color: var(--color-text-dim);
    text-decoration: line-through;
  }

  .after {
    color: var(--color-attention-ink);
  }

  .cap {
    display: block;
    font-size: var(--text-xs);
    color: var(--color-text-dim);
  }

  pre {
    margin: var(--space-1) 0 var(--space-3);
    max-height: 160px;
    overflow: auto;
    padding: var(--space-2);
    border: 1px solid var(--color-line-2);
    border-radius: var(--radius-sm);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    line-height: 1.6;
    white-space: pre;
  }

  pre.after-value {
    margin-bottom: 0;
    border-color: var(--color-attention);
  }
</style>
