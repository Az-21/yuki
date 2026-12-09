<script lang="ts" module>
  import type { MaterialSymbol } from "material-symbols";

  import { apple, arch, windows } from "#icons";
  import type { DesktopApp, Source } from "#lib/db/index.ts";

  export type DesktopAppListProps = {
    apps: readonly DesktopApp[];
  };

  /** Brand marks ship as raw SVG strings while mise uses a Material Symbol icon, so each source tags which renderer to use. */
  type SourceIcon = { kind: "svg"; value: string } | { kind: "symbol"; value: MaterialSymbol };

  const SOURCE_META: Record<Source, { label: string; icon: SourceIcon; tone: string }> = {
    winget: { label: "winget", icon: { kind: "svg", value: windows }, tone: "tone-primary" },
    brew: { label: "Homebrew", icon: { kind: "svg", value: apple }, tone: "tone-surface" },
    yay: { label: "yay", icon: { kind: "svg", value: arch }, tone: "tone-primary" },
    mise: { label: "mise", icon: { kind: "symbol", value: "deployed_code" }, tone: "tone-success" },
  };

  const SEARCH_SELECTORS = [
    (app: DesktopApp) => app.name,
    (app: DesktopApp) => app.description,
    (app: DesktopApp) => app.tags,
  ];
</script>

<script lang="ts">
  import { QCard, QCheckbox, QIcon, QInput } from "@quaffui/quaff";
  import { flip } from "svelte/animate";
  import { fade } from "svelte/transition";

  import CopyButton from "#lib/components/copy-button.svelte";
  import FilterSearch from "#lib/components/filter-search.svelte";
  import MonetizationBadge from "#lib/components/monetization-badge.svelte";
  import SvgIcon from "#lib/components/svg-icon.svelte";
  import TagList from "#lib/components/tag-list.svelte";
  import { installableStores, installCommand, sourceCommandSlots, unavailableWarnings } from "#lib/db/index.ts";
  import { filterByText, motion, sortByName } from "#lib/utils/index.ts";

  let { apps }: DesktopAppListProps = $props();

  let query = $state("");
  let selected = $state<Record<string, boolean>>({});

  const filtered = $derived(sortByName(filterByText(apps, query, SEARCH_SELECTORS)));
  const selectedApps = $derived(apps.filter((app) => selected[app.name] ?? false));
  const aggregateCommands = $derived(sourceCommandSlots(selectedApps));
  const hasAnyCombinedCommand = $derived(aggregateCommands.some((entry) => entry.command !== undefined));
  const warnings = $derived(unavailableWarnings(selectedApps));

  function toggle(name: string, checked: boolean) {
    selected = { ...selected, [name]: checked };
  }
</script>

{#snippet commandRow(source: Source, command: string | undefined)}
  {@const meta = SOURCE_META[source]}
  {@const empty = command === undefined}
  <QInput
    dense
    outlined
    readonly
    value={command ?? ""}
    disabled={empty}
    placeholder={empty ? "$ > _" : undefined}
    aria-label={`${meta.label} install command`}
    class="command-input"
  >
    {#snippet prepend()}
      {#if meta.icon.kind === "svg"}
        <SvgIcon icon={meta.icon.value} size="sm" class={meta.tone} />
      {:else}
        <QIcon name={meta.icon.value} size="sm" class={meta.tone} aria-hidden="true" />
      {/if}
    {/snippet}
    {#snippet append()}
      {#if command !== undefined}
        <CopyButton value={command} label={`Copy ${meta.label} install command`} />
      {/if}
    {/snippet}
  </QInput>
{/snippet}

{#snippet combinedBlock()}
  <QCard bordered class="card-fill">
    <div class="card-header">
      <div class="card-header-main">
        <h3 class="card-title">Combined install commands</h3>
      </div>
    </div>
    <div class="stack-md">
      {#each aggregateCommands as { source, command } (source)}
        {@render commandRow(source, command)}
      {/each}
      {#if selectedApps.length === 0}
        <p class="muted-text">Select one or more apps below to generate a combined install command.</p>
      {:else if !hasAnyCombinedCommand}
        <p class="muted-text">The selected apps have no install commands.</p>
      {/if}
      {#if warnings.length > 0}
        <QCard fill="tertiary" flat class="warning-banner" role="alert">
          <QIcon name="warning" size="sm" aria-hidden="true" />
          <ul class="warning-list">
            {#each warnings as warning (warning)}
              <li>{warning}</li>
            {/each}
          </ul>
        </QCard>
      {/if}
    </div>
  </QCard>
{/snippet}

<div class="stack-md">
  <FilterSearch
    value={query}
    onchange={(next) => (query = next)}
    placeholder="Search desktop apps"
    label="Search desktop apps"
  />

  {@render combinedBlock()}

  {#if filtered.length === 0}
    <p
      class="muted-text"
      in:fade={{ duration: motion.duration.fast, easing: motion.easing.standard }}
      out:fade={{ duration: motion.duration.fast, easing: motion.easing.standard }}
    >
      No apps match your filters.
    </p>
  {:else}
    <div class="card-grid">
      {#each filtered as app (app.name)}
        <div
          class="card-grid-item"
          animate:flip={{ duration: motion.duration.normal, easing: motion.easing.standard }}
          out:fade={{ duration: motion.duration.fast, easing: motion.easing.standard }}
        >
          <QCard class="card-fill">
            <div class="card-header">
              <div class="card-header-main">
                <h3 class="card-title">{app.name}</h3>
                <p class="card-description">{app.description}</p>
              </div>
              <div class="card-header-action">
                <MonetizationBadge monetization={app.monetization} />
                <QCheckbox
                  bind:value={() => selected[app.name] ?? false, (checked) => toggle(app.name, checked ?? false)}
                  aria-label={`Include ${app.name} in the combined install command`}
                />
              </div>
            </div>
            <div class="stack-md">
              <TagList tags={app.tags} />
              {#each installableStores(app) as store (store.source)}
                {@const command = installCommand(store.source, store.id, store.cask)}
                {@render commandRow(store.source, command)}
              {/each}
            </div>
          </QCard>
        </div>
      {/each}
    </div>
  {/if}
</div>
