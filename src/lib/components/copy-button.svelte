<script lang="ts" module>
  const COPIED_RESET_DELAY_MS = 1500;

  export type CopyButtonProps = {
    value: string;
    /** Accessible name for the button. Defaults to "Copy". */
    label?: string;
    class?: string;
  };
</script>

<script lang="ts">
  import { QIcon, QIconBtn } from "@quaffui/quaff";
  import { onDestroy } from "svelte";
  import { scale } from "svelte/transition";

  import { motion } from "#lib/utils/index.ts";

  let { value, label = "Copy", class: className }: CopyButtonProps = $props();

  let copied = $state(false);
  let reset: ReturnType<typeof setTimeout> | undefined;

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      return;
    }
    copied = true;
    clearTimeout(reset);
    reset = setTimeout(() => (copied = false), COPIED_RESET_DELAY_MS);
  }

  onDestroy(() => clearTimeout(reset));
</script>

<QIconBtn flat size="sm" class={className} aria-label={copied ? "Copied" : label} onclick={copy}>
  {#if copied}
    <span in:scale={{ duration: motion.duration.fast, easing: motion.easing.standard, start: 0.4 }}>
      <QIcon name="check" size="sm" class="tone-success" aria-hidden="true" />
    </span>
  {:else}
    <span in:scale={{ duration: motion.duration.fast, easing: motion.easing.standard, start: 0.4 }}>
      <QIcon name="content_copy" size="sm" aria-hidden="true" />
    </span>
  {/if}
</QIconBtn>
