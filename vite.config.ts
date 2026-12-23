import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";

function cssBeforeScriptsPlugin(): Plugin {
  return {
    name: "astrofree-css-before-scripts",
    enforce: "post",
    transformIndexHtml(html) {
      const cssTags: string[] = [];
      const stripped = html.replace(
        /\s*<link\b[^>]*rel=["']stylesheet["'][^>]*href=["']\/assets\/[^"']+["'][^>]*>/gi,
        (match) => {
          cssTags.push(match.trim());
          return "";
        },
      );
      if (cssTags.length === 0) return html;
      return stripped.replace(
        /<script\b[^>]*type=["']module["'][^>]*>/i,
        `${cssTags.join("\n    ")}\n    $&`,
      );
    },
  };
}

function copyUnbundledSrcAssets(): Plugin {
  return {
    name: "copy-unbundled-src-assets",
    apply: "build",
    closeBundle(error?: Error): void {
      if (error) return;
      const distDir = path.resolve(import.meta.dirname, "dist");
      const srcAssets = path.resolve(import.meta.dirname, "src/assets");
      const distAssets = path.resolve(distDir, "src/assets");
      if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
        fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), cssBeforeScriptsPlugin(), copyUnbundledSrcAssets()],
  resolve: {
    dedupe: ["react", "react-dom"],
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  server: {
    hmr: false,
    watch: null,
  },
});
