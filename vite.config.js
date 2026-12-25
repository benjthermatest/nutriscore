import { defineConfig } from "vite";
import { readdirSync } from "node:fs";

const pages = readdirSync(".").filter((file) => file.endsWith(".html"));
for (const file of ["paiement/succes.html", "paiement/annule.html"]) pages.push(file);

export default defineConfig({
  appType: "mpa",
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map((file) => [file.replace(/\.html$/, ""), file])),
    },
  },
});
