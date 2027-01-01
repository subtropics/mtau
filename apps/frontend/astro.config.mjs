// @ts-check
import { defineConfig } from "astro/config";

import svelte from "@astrojs/svelte";

// https://astro.build/config
export default defineConfig({
  vite: {
      server: {
          proxy: {
              "/api": "http://127.0.0.1:3000",
          },
      },
  },

  integrations: [svelte()],
});