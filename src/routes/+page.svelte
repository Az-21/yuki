<script lang="ts">
  import { BrowserExtensionList } from "#lib/components/shared/browser-extension-list/index.ts";
  import { DesktopAppList } from "#lib/components/shared/desktop-app-list/index.ts";
  import { PhoneAppList } from "#lib/components/shared/phone-app-list/index.ts";
  import { Section } from "#lib/components/shared/section/index.ts";
  import { browserExtensions, desktopApps, phoneApps } from "#lib/db/index.ts";
</script>

<main class="page-main">
  <section class="section-block">
    <Section title="Desktop Apps" level={2} />
    <DesktopAppList apps={desktopApps} />
  </section>
  <section class="section-block">
    <Section title="Browser Extensions" level={2} />
    <BrowserExtensionList extensions={browserExtensions} />
  </section>
  <section class="section-block">
    <Section title="Phone Apps" level={2} />
    <PhoneAppList apps={phoneApps} />
  </section>
</main>
