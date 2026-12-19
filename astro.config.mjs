import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  // Ganti dengan domain resmi klien saat deploy produksi
  site: "https://simpel-gigi.dibenerin.com",
  output: "static",
  integrations: [sitemap()],
});
