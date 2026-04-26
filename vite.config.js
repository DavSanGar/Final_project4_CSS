import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  base: "/Final_project4_CSS/",
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
      },
    },
  },
});
