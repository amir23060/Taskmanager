import { defineConfig } from "vite";

export default defineConfig({
  server: {
    proxy: {
      "/api": {
        target: "https://extensions.aitopia.ai",
        changeOrigin: true,
        rewrite: (path) => path.replace("/api"),
      },
    },
  },
});
