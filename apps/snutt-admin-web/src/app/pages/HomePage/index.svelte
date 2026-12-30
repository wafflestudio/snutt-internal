<script lang="ts">
  import Link from '../../design-system/Link.svelte';
  import PageHeader from '../../design-system/PageHeader.svelte';
  import { NAV_SECTIONS } from '../../navigation';
</script>

<div class="page">
  <PageHeader title="SNUTT Admin" />
  <dl>
    {#each NAV_SECTIONS as section (section.href)}
      <dt><Link href={section.href}>{section.label}</Link></dt>
      <dd class="muted">{section.description}</dd>
    {/each}
  </dl>
</div>

<style>
  dl {
    display: grid;
    grid-template-columns: max-content minmax(0, 1fr);
    gap: var(--space-3) var(--space-8);
    margin: 0;
  }

  dd {
    margin: 0;
  }
</style>
