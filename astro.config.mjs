// @ts-check
import { defineConfig, envField } from "astro/config";

import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  site: "https://henilkumar.com",
  env: {
    schema: {
      PUBLIC_WEB3FORMS_KEY: envField.string({
        context: "client",
        access: "public",
      }),
    },
  },
  integrations: [react(), mdx(), sitemap(), icon()],
  markdown: {
    shikiConfig: { theme: "github-dark" },
  },
});
