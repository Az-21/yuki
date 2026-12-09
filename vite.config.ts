import { quaffAssets } from "@quaffui/quaff/plugins/assets";
import adapter from "@sveltejs/adapter-static";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    quaffAssets({
      fonts: {
        roboto: { subsets: ["latin"] },
        icons: { styles: ["outlined"], stripUnused: true },
      },
    }),
    sveltekit({
      compilerOptions: {
        // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
        runes: ({ filename }) => (filename.split(/[/\\]/).includes("node_modules") ? undefined : true),
      },
      adapter: adapter(),
    }),
  ],
});
