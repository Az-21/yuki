<script lang="ts">
  import "./layout.css";
  import { QTheme, Quaff } from "@quaffui/quaff";
  import { onMount } from "svelte";

  import favicon from "#lib/assets/favicon.svg";
  import Navbar from "#lib/components/navbar.svelte";

  import type { LayoutProps } from "./$types";

  const THEME_SEED_COLOR = "#2e7d32";
  const DISPLAY_MODE_KEY = "displayMode";

  let { children }: LayoutProps = $props();

  Quaff.init({ expressive: true });

  onMount(() => {
    QTheme.setThemeVariant("tonalSpot");
    QTheme.setTheme(THEME_SEED_COLOR);

    try {
      const saved = localStorage.getItem(DISPLAY_MODE_KEY);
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
