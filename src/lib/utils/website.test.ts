import { describe, expect, it } from "vitest";

import { websiteKind, type WebsiteKind } from "#lib/utils/index.ts";

describe("websiteKind", () => {
  it.each<{ label: string; url: string; expected: WebsiteKind }>([
    { label: "detects github.com", url: "https://github.com/bitwarden/clients", expected: "github" },
    { label: "detects www.github.com", url: "https://www.github.com/bitwarden/clients", expected: "github" },
    { label: "treats other hosts as other", url: "https://bitwarden.com", expected: "other" },
    { label: "does not match lookalike hosts", url: "https://notgithub.com/bitwarden", expected: "other" },
    { label: "treats values that are not absolute urls as other", url: "github/bitwarden/clients", expected: "other" },
  ])("$label", ({ url, expected }) => {
    expect(websiteKind(url)).toBe(expected);
  });
});
