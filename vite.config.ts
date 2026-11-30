import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },

  vite: {
    build: {
      sourcemap: false,
      cssMinify: true,

      rolldownOptions: {
        output: {
          minify: {
            compress: {
              dropDebugger: true,
            },
          },
        },
      },
    },
  },
});