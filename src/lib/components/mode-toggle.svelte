<script lang="ts" module>
  export type ModeToggleProps = {
    class?: string;
  };
</script>

<script lang="ts">
  import { QIconBtn, QTooltip, Quaff } from "@quaffui/quaff";

  let { class: className }: ModeToggleProps = $props();

  const iconName = $derived(Quaff.darkMode.isActive ? "light_mode" : "dark_mode");
  const tooltipText = $derived(Quaff.darkMode.isActive ? "Switch to light mode" : "Switch to dark mode");
</script>

<QTooltip>
  {#snippet trigger(triggerProps)}
    <QIconBtn
      {...triggerProps}
      outlined
      class={className}
      icon={iconName}
      onclick={() => Quaff.darkMode.toggle()}
      aria-label="Toggle theme"
    />
  {/snippet}
  {tooltipText}
</QTooltip>
