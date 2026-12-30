<script lang="ts">
  import Icon from '../../design-system/Icon.svelte';
  import Link from '../../design-system/Link.svelte';
  import PageHeader from '../../design-system/PageHeader.svelte';
  import { NAV_GROUPS } from '../../navigation';
</script>

<div class="page home">
  <PageHeader title="전체 메뉴" />
  {#each NAV_GROUPS as group (group.label)}
    <section>
      <h2>{group.label}</h2>
      <ul class="card">
        {#each group.sections as section (section.href)}
          <li>
            <Link variant="plain" href={section.href}>
              <Icon name={section.icon} size={24} />
              <span class="text">{section.label}<span class="muted">{section.description}</span></span>
              <Icon name="chevron" size={14} />
            </Link>
          </li>
        {/each}
      </ul>
    </section>
  {/each}
</div>

<style>
  .home {
    max-width: 560px;
  }

  section + section {
    margin-top: var(--space-6);
  }

  h2 {
    margin-bottom: var(--space-2);
    padding: 0 var(--space-5);
    font-size: var(--text-sm);
    font-weight: var(--weight-regular);
    color: var(--color-text-muted);
  }

  ul {
    margin: 0;
    padding-block: var(--space-1);
    list-style: none;
  }

  li + li {
    border-top: 1px solid var(--color-line);
  }

  li :global(a) {
    display: flex;
    align-items: center;
    gap: var(--space-4);
    padding: var(--space-3) 0;
  }

  li :global(svg) {
    color: var(--color-text-muted);
    transition: color 0.15s;
  }

  li :global(a:hover svg) {
    color: var(--color-brand);
  }

  .text {
    flex: 1;
    display: flex;
    flex-direction: column;
    font-size: 15px;
    font-weight: var(--weight-semibold);
  }

  .text .muted {
    font-size: var(--text-sm);
    font-weight: var(--weight-regular);
  }
</style>
