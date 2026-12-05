/**
 * Lets plain Node load the site's TypeScript data files: resolves the "@/"
 * path alias to src/ and adds the ".ts" extension Next resolves implicitly.
 *
 *   node --import ./scripts/lib/ts-alias.mjs --experimental-strip-types <script>
 */
import { register } from "node:module";

register(
  "data:text/javascript," +
    encodeURIComponent(`
import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
const SRC = ${JSON.stringify(new URL("../../src/", import.meta.url).href)};
export async function resolve(specifier, context, next) {
  let target = specifier;
  if (target.startsWith("@/")) target = SRC + target.slice(2);
  if ((target.startsWith("file:") || target.startsWith(".")) && !/\\.[cm]?[jt]sx?$/.test(target)) {
    const base = target.startsWith(".") ? new URL(target, context.parentURL).href : target;
    for (const ext of [".ts", ".tsx", "/index.ts"]) {
      if (existsSync(fileURLToPath(base + ext))) return next(base + ext, context);
    }
  }
  return next(target, context);
}
`),
  import.meta.url
);
