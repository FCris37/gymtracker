import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// El codigo fuente esta en app/. El resultado compilado se escribe en la raiz del
// repositorio (index.html + assets/) para que GitHub Pages lo sirva tal cual.
export default defineConfig({
  root: "app",
  base: "./",
  plugins: [react()],
  build: {
    outDir: "..",
    emptyOutDir: false,
    assetsDir: "assets",
  },
});
