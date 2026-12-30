import { reactRouter } from "@react-router/dev/vite";
import { sentryReactRouter } from "@sentry/react-router/vite";
import { defineConfig } from "vite";

export default defineConfig((config) => ({
  resolve: {
    tsconfigPaths: true,
  },

  plugins: [
    reactRouter(),
    // React Router also resolves Vite's production build config during typegen.
    process.argv[2] !== "typegen" &&
      sentryReactRouter(
        {
          org: "banterability",
          project: "slow-zone",
          authToken: process.env.SENTRY_AUTH_TOKEN,
          release: { name: process.env.VERCEL_GIT_COMMIT_SHA },
        },
        config,
      ),
  ],

  optimizeDeps: {
    exclude: ["@sentry/react-router"],
  },
}));
