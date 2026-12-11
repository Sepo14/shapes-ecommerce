import { put, del } from "@vercel/blob"
import { randomUUID } from "crypto"

const MAX_BYTES = 200 * 1024
const UNSAFE = /<script|<foreignObject|\son\w+\s*=|javascript:/i

export async function NameImage(file: File, name: string) {
  if (file.type !== "image/svg+xml") throw new Error("Only SVG images allowed")
  if (file.size === 0 || file.size > MAX_BYTES) throw new Error("SVG must be under 200 KB")

  const svg = await file.text()
  if (!svg.trimStart().startsWith("<") || UNSAFE.test(svg))
    throw new Error("Unsafe SVG content")

  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "product"
  const blob = await put(`products/${slug}-${randomUUID()}.svg`, svg, {
    access: "public",
    contentType: "image/svg+xml",
  })

  return blob.url
}

// borra solo blobs de Blob; los SVG del seed en /products/ siguen en public/
export async function DeleteImage(url: string) {
  if (url.startsWith("/")) {return}
  await del(url)
}