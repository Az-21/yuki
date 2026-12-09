<script lang="ts">
  import { QHeader, QIcon, QIconBtn } from "@quaffui/quaff";

  import { github } from "#icons";
  import { SvgIcon } from "#lib/components/shared/icon/index.ts";
  import { ModeToggle } from "#lib/components/shared/mode-toggle/index.ts";

  const repositoryUrl = "https://github.com/Az-21/yuki";

  let { class: className }: { class?: string } = $props();
</script>

<QHeader bordered data-slot="navbar" class={["navbar-bar", className]}>
  <a href="/" class="navbar-brand">
    <QIcon name="ac_unit" size="md" aria-hidden="true" />
    <span>Yuki</span>
  </a>
  <div class="navbar-actions">
    <ModeToggle />
    <QIconBtn outlined href={repositoryUrl} aria-label="GitHub repository">
      <SvgIcon icon={github} size="sm" />
    </QIconBtn>
  </div>
</QHeader>
