import { describe, expect, it } from "vitest";

import { browserListingUrl, type Browser } from "#lib/db/index.ts";

describe("browserListingUrl", () => {
  it.each<{ label: string; browser: Browser; id: string; expected: string }>([
    {
      label: "prefixes the Chrome Web Store base url",
      browser: "chrome",
      id: "slug/id",
      expected: "https://chromewebstore.google.com/detail/slug/id",
    },
    {
      label: "prefixes the Edge Add-ons base url",
      browser: "edge",
      id: "slug/id",
      expected: "https://microsoftedge.microsoft.com/addons/detail/slug/id",
    },
    {
      label: "prefixes the Firefox Add-ons base url",
      browser: "firefox",
      id: "slug",
      expected: "https://addons.mozilla.org/en-US/firefox/addon/slug",
    },
  ])("$label", ({ browser, id, expected }) => {
    expect(browserListingUrl(browser, id)).toBe(expected);
  });
});
