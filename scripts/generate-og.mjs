import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outFile = path.join(root, 'public', 'og-image.png')

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#f4f7f4"/>
  <rect x="0" y="0" width="18" height="630" fill="#16a34a"/>
  <g transform="translate(78 78) scale(2.15)">
    <rect x="13" y="0" width="16" height="42" rx="2" fill="#16A34A"/>
    <rect x="0" y="13" width="42" height="16" rx="2" fill="#16A34A"/>
    <g fill="#ffffff" font-family="Liberation Sans, Arial, sans-serif" font-size="8" font-weight="900" text-anchor="middle">
      <text x="6.15" y="24.2">S</text>
      <text x="21" y="24.2">U</text>
      <text x="36.2" y="24.2">M</text>
      <text x="21" y="10.15">F</text>
      <text x="21" y="38.35">N</text>
    </g>
  </g>
  <text x="190" y="118" fill="#111512" font-family="Liberation Sans, Arial, sans-serif" font-size="42" font-weight="800">SumFun</text>
  <text x="192" y="148" fill="#606762" font-family="Liberation Sans, Arial, sans-serif" font-size="16" font-weight="800" letter-spacing="4">ACADEMY</text>
  <text x="78" y="280" fill="#16a34a" font-family="Liberation Sans, Arial, sans-serif" font-size="22" font-weight="800" letter-spacing="3">JOHANNESBURG · ONLINE TUTORING</text>
  <text x="78" y="360" fill="#111512" font-family="Liberation Sans, Arial, sans-serif" font-size="58" font-weight="800">CAPS maths for Grade 8–12</text>
  <text x="78" y="430" fill="#111512" font-family="Liberation Sans, Arial, sans-serif" font-size="58" font-weight="800">and Matric Mathematics.</text>
  <text x="78" y="510" fill="#606762" font-family="Liberation Sans, Arial, sans-serif" font-size="26">See it. Understand it. Use it.</text>
  <rect x="78" y="548" width="280" height="10" rx="5" fill="#16a34a"/>
</svg>`

await mkdir(path.dirname(outFile), { recursive: true })
const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer()
await writeFile(outFile, png)
const meta = await sharp(png).metadata()
console.log(`Wrote ${outFile} (${meta.width}x${meta.height}, ${png.length} bytes)`)
