<script lang="ts">
  import "./layout.css";
  import { QTheme, Quaff } from "@quaffui/quaff";
  import { onMount } from "svelte";

  import favicon from "#lib/assets/favicon.svg";
  import { Navbar } from "#lib/components/shared/navbar/index.ts";

  const THEME_SEED_COLOR = "#2e7d32";

  let { children } = $props();

  Quaff.init({ expressive: true });

  onMount(() => {
    QTheme.setThemeVariant("tonalSpot");
    QTheme.setTheme(THEME_SEED_COLOR);

    try {
      const saved = localStorage.getItem("displayMode");
      if (saved === null) {
        Quaff.darkMode.set(true);
      }
    } catch {
      Quaff.darkMode.set(true);
    }
  });
</script>

<svelte:head>
  <title>Yuki</title>
  <link rel="icon" href={favicon} />
</svelte:head>

<div class="page-shell">
  <Navbar />
  {@render children()}
</div>
