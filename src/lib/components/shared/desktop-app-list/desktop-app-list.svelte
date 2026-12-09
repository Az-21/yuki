<script lang="ts" module>
  import type { MaterialSymbol } from "material-symbols";

  import { apple, arch, windows } from "#icons";
  import type { DesktopApp, Source } from "#lib/db/index.ts";

  /** Brand marks ship as raw SVG strings while mise uses a Material Symbol icon, so each source tags which renderer to use. */
  type SourceIcon = { kind: "svg"; value: string } | { kind: "symbol"; value: MaterialSymbol };

  const sourceMeta: Record<Source, { label: string; icon: SourceIcon; tone: string }> = {
    winget: { label: "winget", icon: { kind: "svg", value: windows }, tone: "tone-primary" },
    brew: { label: "Homebrew", icon: { kind: "svg", value: apple }, tone: "tone-surface" },
    yay: { label: "yay", icon: { kind: "svg", value: arch }, tone: "tone-primary" },
    mise: { label: "mise", icon: { kind: "symbol", value: "deployed_code" }, tone: "tone-success" },
  };

  const searchSelectors = [
    (app: DesktopApp) => app.name,
    (app: DesktopApp) => app.description,
    (app: DesktopApp) => app.tags,
  ];
</script>

<script lang="ts">
  import { QCard, QCheckbox, QIcon, QInput } from "@quaffui/quaff";
  import { flip } from "svelte/animate";
  import { fade } from "svelte/transition";

  import { CopyButton } from "#lib/components/shared/copy-button/index.ts";
  import { FilterSearch } from "#lib/components/shared/filter-search/index.ts";
  import { SvgIcon } from "#lib/components/shared/icon/index.ts";
  import { MonetizationBadge } from "#lib/components/shared/monetization-badge/index.ts";
  import { TagList } from "#lib/components/shared/tag-list/index.ts";
  import {
    combinedSourceCommands,
    installableStores,
    installCommand,
    sourceOrder,
    unavailableWarnings,
  } from "#lib/db/index.ts";
  import { filterByText, motion, sortByName } from "#lib/utils/index.ts";

  let { apps }: { apps: DesktopApp[] } = $props();

  let query = $state("");
  let selected = $state<Record<string, boolean>>({});

  const filtered = $derived(sortByName(filterByText(apps, query, searchSelectors)));
  const selectedApps = $derived(apps.filter((app) => selected[app.name] ?? false));
  const combinedCommands = $derived(combinedSourceCommands(selectedApps));
  const warnings = $derived(unavailableWarnings(selectedApps));

  /** One entry per source in stable order, with an empty command when nothing is selected or a source has no package. Rendering all of them keeps the aggregate a fixed height so ticking a checkbox fills a row instead of adding one. */
  const aggregateCommands = $derived(
    sourceOrder.map((source) => ({
      source,
      command: combinedCommands.find((entry) => entry.source === source)?.command ?? "",
    })),
  );

  function toggle(name: string, checked: boolean) {
    selected = { ...selected, [name]: checked };
  }
</script>

{#snippet commandRow(source: Source, command: string)}
  {@const meta = sourceMeta[source]}
  {@const empty = command.length === 0}
  <QInput
    dense
    outlined
    readonly
    value={command}
    disabled={empty}
    placeholder={empty ? "$ > _" : ""}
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
      {#if !empty}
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
      {:else if combinedCommands.length === 0}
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
  <FilterSearch bind:value={query} placeholder="Search desktop apps" label="Search desktop apps" />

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
