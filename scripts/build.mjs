/**
 * Checks every icon against the standard (README), then writes dist/: the
 * module the app and website import, and plain SVGs. Run it after any change
 * and commit dist/, since installs from GitHub don't build.
 *
 *   npm run build
 */
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const at = (path) => new URL(`../${path}`, import.meta.url)
const json = (path) => JSON.parse(readFileSync(at(path), 'utf8'))
const families = json('families.json')
const list = json('icons.json')

const problems = []
const files = readdirSync(at('icons/')).filter((f) => f.endsWith('.svg')).map((f) => f.slice(0, -4))
for (const name of files) if (!list.some((i) => i.name === name)) problems.push(`${name}.svg isn't in icons.json`)
if (new Set(list.map((i) => i.name)).size !== list.length) problems.push('icons.json names an icon twice')

const ELEMENTS = new Set(['svg', 'g', 'path', 'rect', 'circle', 'ellipse'])
const TOKENS = new Set(['main', 'accent', 'tile'])
const icons = {}
for (const { name, family } of list) {
  const wrong = (why) => problems.push(`${name}: ${why}`)
  if (!families[family]) wrong(`no family "${family}"`)
  if (!files.includes(name)) {
    wrong('no SVG file')
    continue
  }
  const svg = readFileSync(at(`icons/${name}.svg`), 'utf8')
  if (!svg.includes('viewBox="0 0 48 48"')) wrong('the canvas must be 48 × 48')
  for (const [, tag] of svg.matchAll(/<([a-zA-Z]+)/g)) if (!ELEMENTS.has(tag)) wrong(`<${tag}> isn't allowed`)
  for (const [, , value] of svg.matchAll(/\b(fill|stroke)="([^"]*)"/g)) if (value !== 'none' && !TOKENS.has(value)) wrong(`"${value}" isn't a token (main, accent, tile)`)
  for (const [, w] of svg.matchAll(/stroke-width="([^"]*)"/g)) if (w !== '3') wrong(`line weight ${w}; it must be 3`)
  if (/\b(style|opacity|filter|class)=/.test(svg)) wrong('no styles, opacity or filters')
  icons[name] = { family, body: svg.replace(/^[^>]*>|<\/svg>\s*$/g, '').replace(/>\s+</g, '><').trim() }
}
// Vehicles: a wider canvas and their own colours (README).
const { names: vehicleNames, colors: vehicleColors } = json('vehicles.json')
const vehicles = {}
for (const name of vehicleNames) {
  const svg = readFileSync(at(`vehicles/${name}.svg`), 'utf8')
  if (!svg.includes('viewBox="0 0 160 96"')) problems.push(`vehicles/${name}: the canvas must be 160 × 96`)
  for (const [, tag] of svg.matchAll(/<([a-zA-Z]+)/g)) if (!ELEMENTS.has(tag)) problems.push(`vehicles/${name}: <${tag}> isn't allowed`)
  for (const [, , value] of svg.matchAll(/\b(fill|stroke)="([^"]*)"/g)) if (value !== 'none' && !vehicleColors[value]) problems.push(`vehicles/${name}: "${value}" isn't in vehicles.json colors`)
  vehicles[name] = svg.replace(/^[^>]*>|<\/svg>\s*$/g, '').replace(/>\s+</g, '><').trim()
}
if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}

rmSync(at('dist/'), { recursive: true, force: true })
for (const theme of ['light', 'dark']) mkdirSync(at(`dist/svg/${theme}/`), { recursive: true })
const names = list.map((i) => `'${i.name}'`).join(' | ')
writeFileSync(at('dist/data.js'), `export const families = ${JSON.stringify(families)};\nexport const icons = ${JSON.stringify(icons)};\nexport const vehicles = ${JSON.stringify(vehicles)};\nexport const vehicleColors = ${JSON.stringify(vehicleColors)};\n`)
writeFileSync(
  at('dist/data.d.ts'),
  `export type IconName = ${names};\nexport type Family = ${Object.keys(families).map((f) => `'${f}'`).join(' | ')};\nexport type Theme = 'light' | 'dark';\nexport type Colors = { main: string; accent: string; tile: string };\nexport const families: Record<Family, Record<Theme, Colors>>;\nexport const icons: Record<IconName, { family: Family; body: string }>;\nexport type VehicleName = ${vehicleNames.map((n) => `'${n}'`).join(' | ')};\nexport const vehicles: Record<VehicleName, string>;\nexport const vehicleColors: Record<${Object.keys(vehicleColors).map((c) => `'${c}'`).join(' | ')}, string>;\n`,
)
mkdirSync(at('dist/svg/vehicles/'), { recursive: true })
const { iconSvg, vehicleSvg } = await import(at('index.js'))
for (const name of vehicleNames) writeFileSync(at(`dist/svg/vehicles/${name}.svg`), `${vehicleSvg(name)}\n`)
for (const { name } of list) for (const theme of ['light', 'dark']) writeFileSync(at(`dist/svg/${theme}/${name}.svg`), `${iconSvg(name, theme)}\n`)
console.log(`${list.length} icons, ${vehicleNames.length} vehicles`)
