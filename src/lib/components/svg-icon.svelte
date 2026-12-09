<script lang="ts" module>
  import type { HTMLAttributes } from "svelte/elements";

  export type IconSize = "sm" | "md" | "lg";

  const SIZE_CLASS: Record<IconSize, string> = {
    sm: "svg-icon--sm",
    md: "svg-icon--md",
    lg: "svg-icon--lg",
  };

  export type SvgIconProps = Omit<HTMLAttributes<HTMLSpanElement>, "class"> & {
    /** Trusted inline SVG markup from static asset imports (never raw user input). */
    icon: string;
    size?: IconSize;
    /** Accessible name. Omit to mark the icon as decorative. */
    label?: string;
    class?: string;
  };
</script>

<script lang="ts">
  let { icon, size = "md", label, class: className, ...rest }: SvgIconProps = $props();
</script>

<span
  {...rest}
  data-slot="svg-icon"
  class={["svg-icon", SIZE_CLASS[size], className]}
  role={label ? "img" : undefined}
  aria-label={label}
  aria-hidden={label ? undefined : "true"}
>
  {@html icon}
</span>
