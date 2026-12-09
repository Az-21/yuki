<script lang="ts">
  import BrowserExtensionList from "#lib/components/browser-extension-list.svelte";
  import DesktopAppList from "#lib/components/desktop-app-list.svelte";
  import { PhoneAppList } from "#lib/components/phone-app-list/index.ts";
  import Section from "#lib/components/section.svelte";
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
