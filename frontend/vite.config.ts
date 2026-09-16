import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  server: {
    port: 3000,
    // En dev : proxy les appels API vers le backend FastAPI local — mêmes
    // routes que sur HEARTH (vite.config.ts), adaptées aux endpoints du CIS.
    proxy: {
      "/auth": { target: "http://localhost:8000", changeOrigin: true },
      "/axes": { target: "http://localhost:8000", changeOrigin: true },
      "/projets": { target: "http://localhost:8000", changeOrigin: true },
      "/publications": { target: "http://localhost:8000", changeOrigin: true },
      "/actualites": { target: "http://localhost:8000", changeOrigin: true },
      "/ressources": { target: "http://localhost:8000", changeOrigin: true },
      "/institution": { target: "http://localhost:8000", changeOrigin: true },
      "/contact": { target: "http://localhost:8000", changeOrigin: true },
      "/newsletter": { target: "http://localhost:8000", changeOrigin: true },
      "/health": { target: "http://localhost:8000", changeOrigin: true },
    },
  },
});
