<script lang="ts" module>
  import type { PhoneApp, Store } from "#lib/db/index.ts";

  export type PhoneAppListProps = {
    apps: readonly PhoneApp[];
  };

  const STORE_META: Record<Store, { label: string }> = {
    app_store: { label: "App Store" },
    play_store: { label: "Play Store" },
    sideload: { label: "Sideload" },
  };

  const SEARCH_SELECTORS = [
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
  import FilterSearch from "#lib/components/filter-search.svelte";
  import MonetizationBadge from "#lib/components/monetization-badge.svelte";
  import SvgIcon from "#lib/components/svg-icon.svelte";
  import TagList from "#lib/components/tag-list.svelte";
  import { phoneAppListingUrl } from "#lib/db/index.ts";
  import { filterByText, motion, sortByName } from "#lib/utils/index.ts";

  import { storeIconKind } from "./store-icon";

  let { apps }: PhoneAppListProps = $props();

  let query = $state("");

  const filtered = $derived(sortByName(filterByText(apps, query, SEARCH_SELECTORS)));
</script>

<div class="stack-md">
  <FilterSearch value={query} onchange={(next) => (query = next)} placeholder="Search apps" label="Search apps" />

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
                  {@const meta = STORE_META[store.store]}
                  {@const kind = storeIconKind(store.store, store.id)}
                  <QBtn outlined size="xs" href={phoneAppListingUrl(store.store, store.id)} label={meta.label}>
                    {#snippet icon()}
                      {#if kind === "app_store"}
                        <SvgIcon icon={appStore} size="sm" class="tone-primary" />
                      {:else if kind === "play_store"}
                        <SvgIcon icon={googlePlay} size="sm" class="tone-success" />
                      {:else if kind === "github"}
                        <SvgIcon icon={github} size="sm" />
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
