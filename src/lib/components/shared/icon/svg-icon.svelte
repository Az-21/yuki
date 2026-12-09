<script lang="ts" module>
  import type { HTMLAttributes } from "svelte/elements";

  export type IconSize = "sm" | "md" | "lg";

  export type SvgIconProps = Omit<HTMLAttributes<HTMLSpanElement>, "class"> & {
    /** Raw inline SVG markup, e.g. from `import icon from "…svg?raw"`. */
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
  class={["svg-icon", `svg-icon--${size}`, className]}
  role={label ? "img" : undefined}
  aria-label={label}
  aria-hidden={label ? undefined : "true"}
>
  {@html icon}
</span>
