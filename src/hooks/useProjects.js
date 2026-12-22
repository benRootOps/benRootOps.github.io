import { useCallback, useEffect, useState } from "react";
import { asset } from "../utils/asset.js";
import { validateProjects } from "../utils/validateProject.js";

// Charge public/projects/projects.json au runtime (pas à la compilation) :
// modifier le JSON suffit, sans toucher au code React.
// asset() ajoute le préfixe du sous-chemin GitHub Pages (/DevSecOps/).
export default function useProjects() {
  const [state, setState] = useState({ status: "loading", projects: [], issues: [], error: "" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState((s) => ({ ...s, status: "loading", error: "" }));
    (async () => {
      try {
        const res = await fetch(asset("projects/projects.json"), {
          signal: controller.signal,
          cache: "no-cache",
        });
        if (!res.ok) throw new Error(`Fichier introuvable (HTTP ${res.status})`);
        const raw = await res.json();
        const { projects, issues } = validateProjects(raw);
        issues.forEach((i) =>
          (i.level === "error" ? console.error : console.warn)(`[projects.json] ${i.id} : ${i.message}`),
        );
        setState({ status: "ready", projects, issues, error: "" });
      } catch (e) {
        if (e.name === "AbortError") return;
        console.error("[projects.json]", e);
        setState({ status: "error", projects: [], issues: [], error: e.message || "Erreur de chargement" });
      }
    })();
    return () => controller.abort();
  }, [attempt]);

  const reload = useCallback(() => setAttempt((n) => n + 1), []);
  return { ...state, reload };
}