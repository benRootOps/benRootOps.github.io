import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// "base" = nom du dépôt GitHub (sensible à la casse).
// Le site sera servi sur https://<utilisateur>.github.io/DevSecOps/
export default defineConfig({
  base: "/DevSecOps/",
  plugins: [react()],
});
