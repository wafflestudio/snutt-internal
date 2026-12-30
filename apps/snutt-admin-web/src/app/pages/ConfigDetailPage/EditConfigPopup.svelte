<script lang="ts">
  import { useQueryClient } from '@tanstack/svelte-query';

  import type { Token } from '../../../entities/Auth';
  import type { AdminConfig, AdminConfigUpdate } from '../../../entities/Config';
  import ConfirmPopup from '../../components/ConfirmPopup.svelte';
  import { getServiceContext } from '../../contexts/ServiceContext';
  import Button from '../../design-system/Button.svelte';
  import Dialog from '../../design-system/Dialog.svelte';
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
</script>

<Dialog title="컨피그 수정" width="720px" busy={submitting} {onClose} on:submit={onClickReview}>
  <p class="target muted">{configName}, {config.osType}, 조건 ID {config.id}</p>

  <div class="versions">
    <Input
      label="최소 버전"
      autocomplete="off"
      placeholder="제한 없음"
      error={minError}
      disabled={submitting}
      bind:value={minVersion}
    />
    <Input
      label="최대 버전"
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

  <svelte:fragment slot="footer">
    <Button type="button" variant="third" on:click={onClose} disabled={submitting}>취소</Button>
    <Button type="submit" loading={submitting} disabled={!isValid || !isDirty}>변경 내용 확인</Button>
  </svelte:fragment>
</Dialog>

<ConfirmPopup
  bind:isOpen={isConfirmOpen}
  tone="danger"
  title="이 내용으로 저장할까요?"
  description="{config.osType} 항목 하나만 바뀝니다. 다른 OS 항목은 그대로입니다."
  confirmLabel="저장"
  cancelLabel="돌아가서 수정"
  onConfirm={onClickSave}
>
  <dl class="kv">
    <dt>컨피그</dt>
    <dd>{configName}</dd>
    <dt>OS</dt>
    <dd>{config.osType}</dd>
    <dt>조건 ID</dt>
    <dd class="tnum">{config.id}</dd>
    <dt>버전</dt>
    <dd class="tnum">
      {#if versionChanged}
        <div><span class="muted">변경 전</span> {range(config)}</div>
        <div><span class="muted">변경 후</span> {range(update)}</div>
      {:else}
        {range(config)}
      {/if}
    </dd>
    <dt>값</dt>
    <dd>
      {#if valueChanged}
        <span class="muted">변경 전</span>
        <pre>{pretty(config.value)}</pre>
        <span class="muted">변경 후</span>
        <pre>{pretty(update.value)}</pre>
      {:else}
        변경 없음
      {/if}
    </dd>
  </dl>
</ConfirmPopup>

<style>
  .target {
    margin-top: calc(-1 * var(--space-3));
    font-size: var(--text-sm);
  }

  .versions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--space-4);
  }

  pre {
    margin: var(--space-1) 0 var(--space-2);
    max-height: 160px;
    overflow: auto;
    padding: var(--space-2);
    background: var(--color-bg-subtle);
    border-radius: var(--radius);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
  }

  pre:last-child {
    margin-bottom: 0;
  }
</style>
