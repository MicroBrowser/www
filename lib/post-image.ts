export function postImage(name: string) {
  if (name === "notes" || name === "focus") return "/social.jpg";
  const base = name.startsWith("setting-") || name === "split" ? "/demo/" : "/previews/";
  return base + name + "-dark.webp";
}
