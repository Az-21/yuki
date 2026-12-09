<script lang="ts" module>
  import type { MaterialSymbol } from "material-symbols";

  import type { Monetization } from "#lib/db/index.ts";

  export type MonetizationBadgeProps = {
    monetization: Monetization;
    class?: string;
  };

  const MONETIZATION_META: Record<
    Monetization,
    { label: string; tooltip: string; icon: MaterialSymbol; tone: string }
  > = {
    free: {
      label: "Free",
      tooltip: "No ads, no purchases",
      icon: "favorite",
      tone: "tone-success",
    },
    ad_supported: {
      label: "Ad Supported",
      tooltip: "Free, supported by ads",
      icon: "ads_click",
      tone: "tone-tertiary",
    },
    freemium_plus: {
      label: "Freemium Plus",
      tooltip: "Mostly feature complete with great usage limits",
      icon: "redeem",
      tone: "tone-primary",
    },
    freemium_minus: {
      label: "Freemium Minus",
      tooltip: "Core features are gated or have low usage limits",
      icon: "diamond",
      tone: "tone-warning",
    },
    paid: {
      label: "Paid",
      tooltip: "Requires a purchase",
      icon: "paid",
      tone: "tone-error",
    },
  };
</script>

<script lang="ts">
  import { QChip, QTooltip } from "@quaffui/quaff";

  let { monetization, class: className }: MonetizationBadgeProps = $props();

  const meta = $derived(MONETIZATION_META[monetization]);
</script>

<QTooltip>
  {#snippet trigger(triggerProps)}
    <QChip
      {...triggerProps}
      kind="assist"
      noRipple
      icon={meta.icon}
      label={meta.label}
      class={[meta.tone, className]}
    />
  {/snippet}
  {meta.tooltip}
</QTooltip>
