<script lang="ts" module>
  import type { PhoneApp, Store } from "#lib/db/index.ts";

  const storeMeta: Record<Store, { label: string }> = {
    app_store: { label: "App Store" },
    play_store: { label: "Play Store" },
    sideload: { label: "Sideload" },
  };

  const searchSelectors = [
    (app: PhoneApp) => app.name,
    (app: PhoneApp) => app.description,
    (app: PhoneApp) => app.tags,
  ];
</script>

<script lang="ts">
  import { QBtn, QCard, QIcon } from "@quaffui/quaff";
  import { flip } from "svelte/animate";
  import { fade } from "svelte/transition";

  import { appStore, github, googlePlay } from "#icons";
  import { FilterSearch } from "#lib/components/shared/filter-search/index.ts";
  import { SvgIcon } from "#lib/components/shared/icon/index.ts";
  import { MonetizationBadge } from "#lib/components/shared/monetization-badge/index.ts";
  import { TagList } from "#lib/components/shared/tag-list/index.ts";
  import { phoneAppListingUrl } from "#lib/db/index.ts";
  import { filterByText, motion, sortByName } from "#lib/utils/index.ts";

  import { storeIconKind } from "./store-icon";

  let { apps }: { apps: PhoneApp[] } = $props();

  let query = $state("");

  const filtered = $derived(sortByName(filterByText(apps, query, searchSelectors)));
</script>

<div class="stack-md">
  <FilterSearch bind:value={query} placeholder="Search apps" label="Search apps" />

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
              </div>
            </div>
            <TagList tags={app.tags} />
            <div class="cluster-md card-actions">
              {#each app.stores as store (store.store)}
                {#if store.id !== null}
                  {@const meta = storeMeta[store.store]}
                  {@const kind = storeIconKind(store.store, store.id)}
                  <QBtn outlined size="xs" href={phoneAppListingUrl(store.store, store.id)} label={meta.label}>
                    {#snippet icon()}
                      {#if kind === "app_store"}
                        <SvgIcon icon={appStore} size="sm" label="App Store" class="tone-primary" />
                      {:else if kind === "play_store"}
                        <SvgIcon icon={googlePlay} size="sm" label="Play Store" class="tone-success" />
                      {:else if kind === "github"}
                        <SvgIcon icon={github} size="sm" label="GitHub" />
                      {:else}
                        <QIcon name="public" size="sm" aria-hidden="true" />
                      {/if}
                    {/snippet}
                  </QBtn>
                {/if}
              {/each}
            </div>
          </QCard>
        </div>
      {/each}
    </div>
  {/if}
</div>
