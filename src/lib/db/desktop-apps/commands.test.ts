import { describe, expect, it } from "vitest";

import {
  combinedInstallCommand,
  combinedSourceCommands,
  desktopApps,
  hasMise,
  installableStores,
  installCommand,
  sourceCommandSlots,
  sourcePackageIds,
  unavailableWarnings,
  type DesktopApp,
  type Source,
  type SourceListing,
} from "#lib/db/index.ts";

function createApp(name: string, stores: SourceListing[]): DesktopApp {
  return { name, description: "", monetization: "free", tags: [], stores };
}

const bun = createApp("Bun", [
  { source: "winget", id: "Oven-sh.Bun" },
  { source: "mise", id: "bun" },
]);

const brewFormula = createApp("Formula", [{ source: "brew", id: "bun" }]);
const brewCask = createApp("Cask", [{ source: "brew", id: "onlyoffice", cask: true }]);

const onlyWinget = createApp("Only Winget", [
  { source: "winget", id: "Example.App" },
  { source: "brew", id: null },
  { source: "yay", id: null },
  { source: "mise", id: null },
]);

describe("installCommand", () => {
  it.each<{ label: string; source: Source; id: string; cask?: boolean; expected: string }>([
    { label: "uses the winget install prefix", source: "winget", id: "App.Id", expected: "winget install App.Id" },
    { label: "uses the brew install prefix", source: "brew", id: "app", expected: "brew install app" },
    { label: "uses the yay install prefix", source: "yay", id: "app", expected: "yay -S app" },
    { label: "uses the mise install prefix", source: "mise", id: "app", expected: "mise use -g app" },
    {
      label: "adds the cask flag for a Homebrew cask",
      source: "brew",
      id: "onlyoffice",
      cask: true,
      expected: "brew install --cask onlyoffice",
    },
    {
      label: "ignores the cask flag for a source other than Homebrew",
      source: "mise",
      id: "bun",
      cask: true,
      expected: "mise use -g bun",
    },
  ])("$label", ({ source, id, cask, expected }) => {
    expect(installCommand(source, id, cask)).toBe(expected);
  });
});

describe("installableStores", () => {
  it("drops null ids and puts mise first", () => {
    const app = desktopApps.find((entry) => entry.name === "ONLYOFFICE");
    expect(app).toBeDefined();
    expect(installableStores(app as DesktopApp).map((store) => store.source)).toEqual(["winget", "brew", "yay"]);
  });

  it("sorts mise ahead of the OS sources", () => {
    const app = desktopApps.find((entry) => entry.name === "Bun");
    expect(app).toBeDefined();
    expect(installableStores(app as DesktopApp).map((store) => store.source)).toEqual([
      "mise",
      "winget",
      "brew",
      "yay",
    ]);
  });
});

describe("hasMise", () => {
  it("is true when the app has a mise id", () => {
    expect(hasMise(bun)).toBe(true);
  });

  it("is false when the mise id is missing", () => {
    expect(hasMise(onlyWinget)).toBe(false);
  });

  it("is false when there is no mise listing at all", () => {
    expect(hasMise(createApp("Empty", []))).toBe(false);
  });
});

describe("sourcePackageIds", () => {
  it("collects the ids for a source in input order", () => {
    expect(sourcePackageIds([onlyWinget, bun], "winget")).toEqual(["Example.App"]);
  });

  it("drops a mise app from the other sources", () => {
    expect(sourcePackageIds([bun], "brew")).toEqual([]);
    expect(sourcePackageIds([bun], "yay")).toEqual([]);
  });

  it("keeps a mise app in the mise source", () => {
    expect(sourcePackageIds([bun], "mise")).toEqual(["bun"]);
  });

  it("ignores a null id", () => {
    expect(sourcePackageIds([onlyWinget], "brew")).toEqual([]);
  });
});

describe("combinedSourceCommands", () => {
  it("returns one command per source in source order", () => {
    expect(combinedSourceCommands(desktopApps)).toEqual([
      {
        source: "mise",
        command:
          "mise use -g bun neovim yt-dlp typst zoxide bat ripgrep atuin chezmoi fastfetch television rumdl uv starship",
      },
      {
        source: "winget",
        command:
          "winget install Git.Git jdx.mise ONLYOFFICE.DesktopEditors M2Team.NanaZip DesktopPlus.DesktopPlus Microsoft.Edge Mozilla.Firefox Microsoft.PowerToys OBSProject.OBSStudio qBittorrent.qBittorrent Valve.Steam Microsoft.VisualStudioCode ZedIndustries.Zed",
      },
      {
        source: "brew",
        command:
          "brew install git mise && brew install --cask onlyoffice desktop-plus/tap/desktop-plus microsoft-edge firefox obs qbittorrent steam visual-studio-code zed",
      },
      {
        source: "yay",
        command:
          "yay -S git mise onlyoffice-bin desktop-plus-bin microsoft-edge-stable-bin firefox obs-studio qbittorrent steam visual-studio-code-bin zed",
      },
    ]);
  });

  it("chains Homebrew formulae and casks with && into one command", () => {
    expect(combinedSourceCommands([brewFormula, brewCask])).toEqual([
      { source: "brew", command: "brew install bun && brew install --cask onlyoffice" },
    ]);
  });

  it("omits sources with nothing to install", () => {
    expect(combinedSourceCommands([onlyWinget])).toEqual([{ source: "winget", command: "winget install Example.App" }]);
  });

  it("returns nothing when no app has a usable id", () => {
    expect(combinedSourceCommands([])).toEqual([]);
  });
});

describe("sourceCommandSlots", () => {
  it("returns every source in stable order with undefined when empty", () => {
    expect(sourceCommandSlots([])).toEqual([
      { source: "mise", command: undefined },
      { source: "winget", command: undefined },
      { source: "brew", command: undefined },
      { source: "yay", command: undefined },
    ]);
  });

  it("fills only the matching source slots", () => {
    expect(sourceCommandSlots([onlyWinget, bun])).toEqual([
      { source: "mise", command: "mise use -g bun" },
      { source: "winget", command: "winget install Example.App" },
      { source: "brew", command: undefined },
      { source: "yay", command: undefined },
    ]);
  });
});

describe("combinedInstallCommand", () => {
  it("builds one command per source with mise taking priority", () => {
    expect(combinedInstallCommand(desktopApps)).toBe(
      [
        "mise use -g bun neovim yt-dlp typst zoxide bat ripgrep atuin chezmoi fastfetch television rumdl uv starship",
        "winget install Git.Git jdx.mise ONLYOFFICE.DesktopEditors M2Team.NanaZip DesktopPlus.DesktopPlus Microsoft.Edge Mozilla.Firefox Microsoft.PowerToys OBSProject.OBSStudio qBittorrent.qBittorrent Valve.Steam Microsoft.VisualStudioCode ZedIndustries.Zed",
        "brew install git mise && brew install --cask onlyoffice desktop-plus/tap/desktop-plus microsoft-edge firefox obs qbittorrent steam visual-studio-code zed",
        "yay -S git mise onlyoffice-bin desktop-plus-bin microsoft-edge-stable-bin firefox obs-studio qbittorrent steam visual-studio-code-bin zed",
      ].join("\n"),
    );
  });

  it("omits sources with nothing to install", () => {
    expect(combinedInstallCommand([onlyWinget])).toBe("winget install Example.App");
  });

  it("returns an empty string for no apps", () => {
    expect(combinedInstallCommand([])).toBe("");
  });
});

describe("unavailableWarnings", () => {
  it("warns about an app missing on an OS when mise cannot cover it", () => {
    const nanazip = desktopApps.find((entry) => entry.name === "NanaZip");
    expect(nanazip).toBeDefined();
    expect(unavailableWarnings([nanazip as DesktopApp])).toEqual([
      "Not available on macOS: NanaZip",
      "Not available on Arch Linux: NanaZip",
    ]);
  });

  it("does not warn about an app that mise can install", () => {
    expect(unavailableWarnings([bun])).toEqual([]);
  });
});
