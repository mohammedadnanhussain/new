import { cpSync, existsSync } from "node:fs"
import { join } from "node:path"

const root = process.cwd()

const copies = [
  [join(root, "public"), join(root, ".next", "standalone", "public")],
  [join(root, ".next", "static"), join(root, ".next", "standalone", ".next", "static")],
]

for (const [src, dest] of copies) {
  if (!existsSync(src)) continue
  cpSync(src, dest, { recursive: true })
}
