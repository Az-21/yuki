<script lang="ts" module>
  const REPOSITORY_URL = "https://github.com/Az-21/yuki";

  export type NavbarProps = {
    class?: string;
  };
</script>

<script lang="ts">
  import { QHeader, QIcon, QIconBtn } from "@quaffui/quaff";

  import { github } from "#icons";
  import ModeToggle from "#lib/components/mode-toggle.svelte";
  import SvgIcon from "#lib/components/svg-icon.svelte";

  let { class: className }: NavbarProps = $props();
</script>

<QHeader bordered data-slot="navbar" class={["navbar-bar", className]}>
  <a href="/" class="navbar-brand">
    <QIcon name="ac_unit" size="md" aria-hidden="true" />
    <span>Yuki</span>
  </a>
  <div class="navbar-actions">
    <ModeToggle />
    <QIconBtn outlined href={REPOSITORY_URL} aria-label="GitHub repository">
      <SvgIcon icon={github} size="sm" />
    </QIconBtn>
  </div>
</QHeader>
