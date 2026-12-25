export function postImage(name: string) {
  if (["pets","desktop","quiet","voice","history","scroll","tabs","resize"].includes(name)) return "/stories/" + name + ".svg";
  if (name === "notes" || name === "focus") return "/social.jpg";
  const base = name.startsWith("setting-") || name === "split" || name === "profiles" ? "/demo/" : "/previews/";
  return base + name + "-dark.webp";
}
