import { describe, expect, it } from "vitest";

import { phoneAppListingUrl, type Store } from "#lib/db/index.ts";

describe("phoneAppListingUrl", () => {
  it.each<{ label: string; store: Store; id: string; expected: string }>([
    {
      label: "prefixes the App Store base url",
      store: "app_store",
      id: "1288723196",
      expected: "https://apps.apple.com/app/id1288723196",
    },
    {
      label: "prefixes the Play Store base url",
      store: "play_store",
      id: "com.microsoft.emmx",
      expected: "https://play.google.com/store/apps/details?id=com.microsoft.emmx",
    },
    {
      label: "returns a sideload url unchanged",
      store: "sideload",
      id: "https://github.com/mihonapp/mihon/releases",
      expected: "https://github.com/mihonapp/mihon/releases",
    },
  ])("$label", ({ store, id, expected }) => {
    expect(phoneAppListingUrl(store, id)).toBe(expected);
  });
});
