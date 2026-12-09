import { describe, expect, it } from "vitest";

import type { Store } from "#lib/db/index.ts";

import { storeIconKind, type StoreIconKind } from "./store-icon";

describe("storeIconKind", () => {
  it.each<{ label: string; store: Store; id: string; expected: StoreIconKind }>([
    {
      label: "uses the App Store icon for an App Store listing",
      store: "app_store",
      id: "1288723196",
      expected: "app_store",
    },
    {
      label: "uses the Play Store icon for a Play Store listing",
      store: "play_store",
      id: "com.microsoft.emmx",
      expected: "play_store",
    },
    {
      label: "uses the GitHub icon for a sideload hosted on GitHub",
      store: "sideload",
      id: "https://github.com/mihonapp/mihon/releases",
      expected: "github",
    },
    {
      label: "falls back to the globe for a sideload on another host",
      store: "sideload",
      id: "https://f-droid.org/packages/example",
      expected: "globe",
    },
    {
      label: "falls back to the globe for a bare sideload id",
      store: "sideload",
      id: "example.apk",
      expected: "globe",
    },
  ])("$label", ({ store, id, expected }) => {
    expect(storeIconKind(store, id)).toBe(expected);
  });
});
