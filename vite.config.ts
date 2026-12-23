import { cloudflareDevProxy } from "@react-router/dev/vite/cloudflare";
import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig(({ isSsrBuild }) => ({
  build: {
    rollupOptions: isSsrBuild
      ? {
          // input: "./workers/app.ts",
          input: {
            "assets/server-build.js": "virtual:react-router/server-build",
            "index.js": "./workers/app.ts",
          },
          output: {
            entryFileNames: "[name]",
          },
        }
      : undefined,
  },
  ssr: {
    target: "webworker",
    noExternal: true,
    resolve: {
      conditions: ["workerd", "browser"],
    },
    optimizeDeps: {
      include: [
        "react",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "react-dom",
        "react-dom/server",
        "react-router",
      ],
    },
  },
  plugins: [
    cloudflareDevProxy({
      getLoadContext: () => ({
        VALUE_FROM_CLOUDFLARE: "Hello from Cloudflare",
        WORDS_OF_THE_DAY: { start: "GREAT", target: "GREET" },
      }),
    }),
    reactRouter(),
    tsconfigPaths(),
  ],
}));
