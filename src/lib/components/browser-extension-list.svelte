<script lang="ts" module>
  import { chrome, edge, firefox } from "#icons";
  import type { Browser, BrowserExtension } from "#lib/db/index.ts";

  export type BrowserExtensionListProps = {
    extensions: readonly BrowserExtension[];
  };

  type StoreMeta = { label: string; icon: string; tone: string };

  const STORE_META: Record<Browser, StoreMeta> = {
    edge: { label: "Edge", icon: edge, tone: "tone-success" },
    firefox: { label: "Firefox", icon: firefox, tone: "tone-warning" },
    chrome: { label: "Chrome", icon: chrome, tone: "tone-primary" },
  };

  const SEARCH_SELECTORS = [
    (extension: BrowserExtension) => extension.name,
    (extension: BrowserExtension) => extension.description,
    (extension: BrowserExtension) => extension.tags,
  ];
</script>

<script lang="ts">
  import { QBtn, QBtnGroup, QCard, QIcon, QIconBtn, QTooltip } from "@quaffui/quaff";
  import { flip } from "svelte/animate";
  import { fade } from "svelte/transition";

  import { github } from "#icons";
  import FilterSearch from "#lib/components/filter-search.svelte";
  import MonetizationBadge from "#lib/components/monetization-badge.svelte";
  import SvgIcon from "#lib/components/svg-icon.svelte";
  import TagList from "#lib/components/tag-list.svelte";
  import { browserListingUrl } from "#lib/db/index.ts";
  import { filterByText, motion, sortByName, websiteKind } from "#lib/utils/index.ts";

  let { extensions }: BrowserExtensionListProps = $props();

  let query = $state("");

  const filtered = $derived(sortByName(filterByText(extensions, query, SEARCH_SELECTORS)));
</script>

{#snippet storeButton(browser: Browser, id: string, meta: StoreMeta)}
  <QBtn outlined size="xs" href={browserListingUrl(browser, id)} label={meta.label}>
    {#snippet icon()}
      <SvgIcon icon={meta.icon} size="sm" class={meta.tone} />
    {/snippet}
  </QBtn>
{/snippet}

<div class="stack-md">
  <FilterSearch
    value={query}
    onchange={(next) => (query = next)}
    placeholder="Search extensions"
    label="Search extensions"
  />

  {#if filtered.length === 0}
    <p
      class="muted-text"
      in:fade={{ duration: motion.duration.fast, easing: motion.easing.standard }}
      out:fade={{ duration: motion.duration.fast, easing: motion.easing.standard }}
    >
      No extensions match your filters.
    </p>
  {:else}
    <div class="card-grid">
      {#each filtered as extension (extension.name)}
        {@const website = extension.website}
        {@const site = websiteKind(website)}
        <div
          class="card-grid-item"
          animate:flip={{ duration: motion.duration.normal, easing: motion.easing.standard }}
          out:fade={{ duration: motion.duration.fast, easing: motion.easing.standard }}
        >
          <QCard class="card-fill">
            <div class="card-header">
              <div class="card-header-main">
                <h3 class="card-title">{extension.name}</h3>
                <p class="card-description">{extension.description}</p>
              </div>
              <div class="card-header-action">
                <MonetizationBadge monetization={extension.monetization} />
              </div>
            </div>
            <TagList tags={extension.tags} />
            <div class="cluster-md card-actions">
              {#each extension.stores as store (store.browser)}
                {@const meta = STORE_META[store.browser]}
                {#if store.id !== null}
                  {#if store.mobile}
                    <QBtnGroup connected spread={false} size="xs">
                      {@render storeButton(store.browser, store.id, meta)}
                      <QTooltip>
                        {#snippet trigger(triggerProps)}
                          <QIconBtn
                            {...triggerProps}
                            outlined
                            size="xs"
                            icon="mobile"
                            aria-label={`Also available on the ${meta.label} phone app`}
                          />
                        {/snippet}
                        Also available on the {meta.label} phone app
                      </QTooltip>
                    </QBtnGroup>
                  {:else}
                    {@render storeButton(store.browser, store.id, meta)}
                  {/if}
                {/if}
              {/each}
              <QBtn outlined size="xs" href={website} label={site === "github" ? "GitHub" : "Website"}>
                {#snippet icon()}
                  {#if site === "github"}
                    <SvgIcon icon={github} size="sm" />
                  {:else}
                    <QIcon name="public" size="sm" aria-hidden="true" />
                  {/if}
                {/snippet}
              </QBtn>
            </div>
          </QCard>
        </div>
      {/each}
    </div>
  {/if}
</div>
