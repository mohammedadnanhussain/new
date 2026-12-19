import { cpSync, existsSync } from "node:fs"
import { join, resolve, relative, isAbsolute } from "node:path"
import config from "../next.config.mjs"

const root = process.cwd()
const dist = resolve(root, config.distDir || ".next")
const relativeDist = relative(root, dist)
if (!relativeDist || relativeDist.startsWith("..") || isAbsolute(relativeDist)) {
  throw new Error("Build directory must be inside the project")
}
const standalone = join(dist, "standalone")
if (!existsSync(join(standalone, "server.js"))) {
  throw new Error("Standalone server missing: run next build first")
}

const copies = [
  [join(root, "public"), join(standalone, "public")],
  [join(dist, "static"), join(standalone, relativeDist, "static")],
]

for (const [src, dest] of copies) {
  if (!existsSync(src)) continue
  cpSync(src, dest, { recursive: true })
}
