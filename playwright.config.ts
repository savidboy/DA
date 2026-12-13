import { defineConfig } from "@playwright/test";
const dev = process.env.TEST_DEV === "1";
const port = dev ? 4511 : 4510;
const baseURL = `http://127.0.0.1:${port}`;
export default defineConfig({
  testDir: "tests",
  workers: 2,
  fullyParallel: true,
  use: {
    baseURL,
    channel: "msedge",
    reducedMotion: "reduce",
    viewport: { width: 390, height: 844 },
    actionTimeout: 5000,
  },
  webServer: {
    command: `npm run ${dev ? "dev" : "preview"} -- --host 127.0.0.1 --port ${port}`,
    url: baseURL,
    reuseExistingServer: true,
  },
});
