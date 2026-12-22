// Construit un chemin valide quelle que soit l'URL de déploiement.
// "assets/profile.jpg" ou "/assets/profile.jpg" -> "/DevSecOps/assets/profile.jpg"
// Les URL externes (https:, data:) sont laissées telles quelles.
export function asset(path) {
  if (!path) return "";
  if (/^(https?:|data:|blob:)/i.test(path)) return path;
  return import.meta.env.BASE_URL + path.replace(/^\/+/, "");
}
