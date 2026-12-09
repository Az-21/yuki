<script lang="ts" module>
  export type SectionProps = {
    title: string;
    /** Optional supporting text shown under the title. */
    subtitle?: string;
    /** Heading level for the title. Defaults to 2 so a page's own h1 stays unique. */
    level?: 1 | 2 | 3 | 4 | 5 | 6;
    class?: string;
  };
</script>

<script lang="ts">
  let { title, subtitle, level = 2, class: className }: SectionProps = $props();
</script>

<div data-slot="section" class={["stack-xs", className]}>
  <svelte:element this={`h${level}`} class="section-heading">
    {title}
  </svelte:element>
  {#if subtitle}
    <p class="muted-text">{subtitle}</p>
  {/if}
</div>
