<script lang="ts">
  import { createEventDispatcher, tick } from 'svelte';

  import { uid } from './field';
  import Icon from './Icon.svelte';

  /**
   * 목록에서 하나를 고르는 칸. 펼친 목록은 SNUTT 웹의 드롭다운 모양이다.
   * 키보드: Enter / Space / 방향키로 열고, 방향키 / Home / End / 첫 글자로 이동, Enter 로 선택, Esc 로 닫는다.
   */
  export let value: string | undefined | null;
  export let values: { value: string; label: string }[];
  export let label: string;
  export let required = false;
  export let disabled = false;
  export let width: string | undefined = undefined;
  export let id: string = uid('select');

  const dispatch = createEventDispatcher<{ change: string }>();

  let root: HTMLDivElement;
  let list: HTMLUListElement | undefined;
  let open = false;
  let up = false;
  let index = 0;

  $: selected = values.find((option) => option.value === value);

  const highlight = async (next: number) => {
    index = Math.max(0, Math.min(values.length - 1, next));
    await tick();
    list?.children[index]?.scrollIntoView({ block: 'nearest' });
  };

  const show = () => {
    // 아래가 좁고 위가 더 넓으면 위로 펼친다
    const rect = root.getBoundingClientRect();
    const below = window.innerHeight - rect.bottom;
    up = below < Math.min(values.length * 40 + 24, 320) && rect.top > below;
    open = true;
    highlight(values.findIndex((option) => option.value === value));
  };

  const close = () => {
    open = false;
  };

  const choose = (i: number) => {
    const option = values[i];
    close();
    if (!option || option.value === value) return;
    value = option.value;
    dispatch('change', option.value);
  };

  const onKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Tab') return close();
    if (e.isComposing || e.metaKey || e.ctrlKey || e.altKey) return;

    if (!open) {
      if (!['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
      e.preventDefault();
      return show();
    }

    if (e.key === 'Escape') close();
    else if (e.key === 'Enter' || e.key === ' ') choose(index);
    else if (e.key === 'ArrowDown') highlight(index + 1);
    else if (e.key === 'ArrowUp') highlight(index - 1);
    else if (e.key === 'Home') highlight(0);
    else if (e.key === 'End') highlight(values.length - 1);
    else if (e.key.length === 1) {
      const key = e.key.toLowerCase();
      const order = values.map((_, i) => (index + 1 + i) % values.length);
      const next = order.find((i) => values[i].label.toLowerCase().startsWith(key));
      if (next !== undefined) highlight(next);
    } else return;
    e.preventDefault();
  };

  const onPointerdown = (e: PointerEvent) => {
    if (open && !root.contains(e.target as Node)) close();
  };
</script>

<svelte:window on:pointerdown={onPointerdown} />

<div class="field" style:width>
  <label for={id} id="{id}-label" class="field-label"
    >{label}{#if required}<span class="field-required" aria-hidden="true">*</span>{/if}</label
  >
  <div class="wrap" bind:this={root}>
    <button
      {id}
      type="button"
      class="control"
      class:open
      {disabled}
      role="combobox"
      aria-haspopup="listbox"
      aria-expanded={open}
      aria-controls="{id}-list"
      aria-labelledby="{id}-label {id}-value"
      aria-activedescendant={open ? `${id}-${index}` : undefined}
      on:click={() => (open ? close() : show())}
      on:keydown={onKeydown}
      on:blur={close}
    >
      <span id="{id}-value">{selected?.label ?? ''}</span>
      <Icon name="chevron" size={12} />
    </button>

    {#if open}
      <!-- 포커스는 버튼에 남는다. 키보드는 버튼의 onKeydown 이 처리한다 -->
      <!-- svelte-ignore a11y-click-events-have-key-events -->
      <ul bind:this={list} id="{id}-list" class:up role="listbox" aria-labelledby="{id}-label">
        {#each values as option, i (option.value)}
          <li
            id="{id}-{i}"
            role="option"
            aria-selected={option.value === value}
            class:highlighted={i === index}
            on:pointermove={() => (index = i)}
            on:mousedown|preventDefault
            on:click={() => choose(i)}
          >
            {option.label}
            {#if option.value === value}<Icon name="check" size={16} />{/if}
          </li>
        {/each}
      </ul>
    {/if}
  </div>
</div>

<style>
  .wrap {
    position: relative;
  }

  button {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
    text-align: left;
    cursor: pointer;
  }

  button:hover:not(:disabled) {
    border-color: var(--color-text-muted);
  }

  button.open,
  button.open:hover {
    border-color: var(--color-brand);
  }

  button span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  button :global(svg) {
    color: var(--color-text-muted);
    transform: rotate(90deg);
    transition: transform 0.15s;
  }

  button.open :global(svg) {
    transform: rotate(-90deg);
  }

  ul {
    position: absolute;
    top: calc(100% + 4px);
    left: 0;
    z-index: var(--z-index-popup);
    min-width: 100%;
    max-height: 320px;
    margin: 0;
    padding: var(--space-1);
    overflow-y: auto;
    border: 1px solid var(--color-line);
    border-radius: var(--radius-card);
    background: var(--color-bg);
    box-shadow: var(--shadow-menu);
    list-style: none;
  }

  ul.up {
    top: auto;
    bottom: calc(100% + 4px);
  }

  li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-4);
    min-height: 40px;
    padding: 0 var(--space-3);
    border-radius: var(--radius);
    white-space: nowrap;
    cursor: pointer;
  }

  li.highlighted {
    background: var(--color-bg-hover);
  }

  li[aria-selected='true'] {
    font-weight: var(--weight-semibold);
  }

  li :global(svg) {
    color: var(--color-brand);
  }
</style>
