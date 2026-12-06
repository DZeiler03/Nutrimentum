import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

export async function resolve(specifier, context, nextResolve) {
  if (!specifier.startsWith("@/")) return nextResolve(specifier, context);
  let relative = specifier.slice(2);
  if (!relative.endsWith(".ts") && !relative.endsWith(".tsx")) {
    const ts = fileURLToPath(new URL(`../src/${relative}.ts`, import.meta.url));
    const tsx = fileURLToPath(new URL(`../src/${relative}.tsx`, import.meta.url));
    if (existsSync(ts)) relative += ".ts";
    else if (existsSync(tsx)) relative += ".tsx";
  }
  return nextResolve(new URL(`../src/${relative}`, import.meta.url).href, context);
}
