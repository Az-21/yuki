<script lang="ts" module>
  import type { Tag } from "#lib/db/index.ts";

  export type TagListProps = {
    tags: readonly Tag[];
    class?: string;
  };
</script>

<script lang="ts">
  import { QChip } from "@quaffui/quaff";

  let { tags, class: className }: TagListProps = $props();
</script>

{#if tags.length > 0}
  <ul class={["tag-list", className]}>
    {#each tags as tag (tag)}
      <li>
        <QChip kind="suggestion" noRipple tabindex={-1} class="tag-chip" label={tag} />
      </li>
    {/each}
  </ul>
{/if}
