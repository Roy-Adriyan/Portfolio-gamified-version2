import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Allow overriding the base path via env for different deploy targets.
  // Examples:
  // - Vercel/Netlify: VITE_BASE="/"
  // - GitHub Pages (repo: Natural_language_query): VITE_BASE="/Natural_language_query/"
  const base = process.env.VITE_BASE || "/";

  return {
    base,
    plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
