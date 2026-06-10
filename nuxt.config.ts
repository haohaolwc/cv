// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["@/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
  },
  app: {
    baseURL: "/my-cv/",
    buildAssetsDir: "/static/",
  },
  nitro: {
    preset: "github_pages",
    prerender: {
      routes: ["/"],
    },
  },
  routeRules: {
    "/**": { prerender: true },
  },
});
