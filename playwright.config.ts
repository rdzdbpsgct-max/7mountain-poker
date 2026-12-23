import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3283";
export default defineConfig({
  testDir: "./tests",
  use: { baseURL, contextOptions: { reducedMotion: "reduce" } },
  webServer: {
    command: "npm run start -- -H 127.0.0.1 -p 3283",
    url: baseURL,
  },
  projects: [
    { name: "desktop", use: { browserName: "chromium", viewport: { width: 1440, height: 900 } } },
    {
      name: "phone",
      use: { browserName: "webkit", viewport: { width: 390, height: 844 }, hasTouch: true },
    },
    {
      name: "tablet",
      use: { browserName: "webkit", viewport: { width: 820, height: 1180 }, hasTouch: true },
    },
  ],
});
