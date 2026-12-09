<script lang="ts" module>
  export type FilterSearchProps = {
    value: string;
    onchange: (value: string) => void;
    placeholder?: string;
    /** Accessible name for the input. Defaults to the placeholder. */
    label?: string;
    class?: string;
  };
</script>

<script lang="ts">
  import { QIcon, QIconBtn, QInput } from "@quaffui/quaff";

  let { value, onchange, placeholder = "Search", label = placeholder, class: className }: FilterSearchProps = $props();
</script>

<QInput
  outlined
  rounded
  dense
  type="search"
  bind:value={() => value, (next) => onchange(next === null || next === undefined ? "" : String(next))}
  {placeholder}
  aria-label={label}
  class={className}
>
  {#snippet prepend()}
    <QIcon name="search" size="sm" aria-hidden="true" />
  {/snippet}
  {#snippet append()}
    {#if value.length > 0}
      <QIconBtn flat size="xs" icon="close" aria-label="Clear search" onclick={() => onchange("")} />
    {/if}
  {/snippet}
</QInput>
