// Validation + normalisation des entrées de projects.json.
// Objectif : une entrée incomplète ou mal formée est ignorée (avec un message),
// elle ne fait jamais planter toute la section.

export const STATUSES = ["completed", "in-progress"];

const isStr = (v) => typeof v === "string" && v.trim() !== "";
const str = (v) => (isStr(v) ? v.trim() : "");
const strList = (v) => (Array.isArray(v) ? v.filter(isStr).map((s) => s.trim()) : []);

// Lien externe : uniquement http(s). Bloque javascript:, data:, etc.
export function httpUrl(v) {
  return isStr(v) && /^https?:\/\//i.test(v.trim()) ? v.trim() : "";
}

// Image : http(s) ou chemin relatif au site ("assets/x.png"). Bloque javascript:, data:, //hôte.
export function imageUrl(v) {
  if (!isStr(v)) return "";
  const s = v.trim();
  if (/^https?:\/\//i.test(s)) return s;
  if (s.startsWith("//") || /^[a-z][a-z0-9+.-]*:/i.test(s)) return "";
  return s;
}

function normalizeImage(item) {
  const raw = typeof item === "string" ? { src: item } : item;
  if (!raw || typeof raw !== "object") return null;
  const src = imageUrl(raw.src);
  if (!src) return null;
  return {
    src,
    caption: str(raw.caption),
    alt: str(raw.alt),
    kind: raw.kind === "mobile" ? "mobile" : "desktop",
  };
}

export function validateProject(raw) {
  const errors = [];
  const warnings = [];

  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { project: null, errors: ["l'entrée n'est pas un objet { ... }"], warnings };
  }
  for (const field of ["id", "title", "description"]) {
    if (!isStr(raw[field])) errors.push(`champ obligatoire manquant ou vide : "${field}"`);
  }
  if (errors.length) return { project: null, errors, warnings };

  let status = str(raw.status);
  if (!STATUSES.includes(status)) {
    warnings.push(`status "${status}" inconnu (attendu : ${STATUSES.join(" ou ")}) — "in-progress" utilisé`);
    status = "in-progress";
  }

  const github = httpUrl(raw.github);
  const demo = httpUrl(raw.demo);
  if (isStr(raw.github) && !github) warnings.push('"github" ignoré : doit commencer par http:// ou https://');
  if (isStr(raw.demo) && !demo) warnings.push('"demo" ignoré : doit commencer par http:// ou https://');

  const gallery = Array.isArray(raw.gallery) ? raw.gallery.map(normalizeImage).filter(Boolean) : [];

  let architecture = null;
  if (raw.architecture && typeof raw.architecture === "object") {
    const src = imageUrl(raw.architecture.src);
    if (src) architecture = { src, alt: str(raw.architecture.alt), caption: str(raw.architecture.caption) };
  }

  let highlight = null;
  if (raw.highlight && typeof raw.highlight === "object") {
    const image = imageUrl(raw.highlight.image);
    if (image) {
      highlight = {
        title: str(raw.highlight.title),
        frameTitle: str(raw.highlight.frameTitle),
        image,
        alt: str(raw.highlight.alt),
        note: str(raw.highlight.note),
      };
    }
  }

  const project = {
    id: raw.id.trim(),
    title: raw.title.trim(),
    subtitle: str(raw.subtitle),
    description: raw.description.trim(),
    category: str(raw.category) || "Projet",
    status,
    featured: raw.featured === true,
    isPrivate: raw.private === true,
    technologies: strList(raw.technologies),
    image: imageUrl(raw.image) || gallery[0]?.src || "",
    gallery,
    github,
    demo,
    features: strList(raw.features),
    achievements: strList(raw.achievements),
    details: strList(raw.details),
    planned: strList(raw.planned),
    architecture,
    highlight,
  };
  return { project, errors, warnings };
}

// Valide toute la liste. Retourne les projets valides + la liste des problèmes.
export function validateProjects(raw) {
  const issues = [];
  if (!Array.isArray(raw)) {
    issues.push({ level: "error", id: "", message: "projects.json doit contenir un tableau [ ... ]" });
    return { projects: [], issues };
  }
  const projects = [];
  const seen = new Set();
  raw.forEach((entry, index) => {
    const label = isStr(entry?.id) ? entry.id.trim() : `entrée n°${index + 1}`;
    const { project, errors, warnings } = validateProject(entry);
    warnings.forEach((message) => issues.push({ level: "warning", id: label, message }));
    if (!project) {
      errors.forEach((message) => issues.push({ level: "error", id: label, message: `${message} — projet ignoré` }));
      return;
    }
    if (seen.has(project.id)) {
      issues.push({ level: "error", id: label, message: "id déjà utilisé par un autre projet — projet ignoré" });
      return;
    }
    seen.add(project.id);
    projects.push(project);
  });
  return { projects, issues };
}