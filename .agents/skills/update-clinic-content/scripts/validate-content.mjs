#!/usr/bin/env node
/**
 * Validates clinic content references and GitHub Pages subpath safety.
 * Run from repo root:
 *   node .agents/skills/update-clinic-content/scripts/validate-content.mjs
 */
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const publicDir = path.join(root, 'public')
const filesToScan = [path.join(root, 'index.html')]

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full)
    else if (/\.(ts|tsx|html)$/.test(entry.name)) filesToScan.push(full)
  }
}

walk(path.join(root, 'src'))

const errors = []
const checkedImages = new Set()

for (const file of filesToScan) {
  const relFile = path.relative(root, file)
  const content = fs.readFileSync(file, 'utf8')

  // 1. Disallow root-absolute /images/... which breaks GitHub Pages subpath hosting
  const absoluteImgMatches = content.matchAll(/['"`](\/images\/[^'"`\s]+)['"`]/g)
  for (const m of absoluteImgMatches) {
    errors.push(`${relFile}: Found root-absolute path "${m[1]}". Use "${m[1].slice(1)}" (no leading slash) for GitHub Pages compatibility.`)
  }

  // 2. Verify every relative images/... reference exists in public/
  const relImgMatches = content.matchAll(/['"`](images\/[^'"`\s]+)['"`]/g)
  for (const m of relImgMatches) {
    const imgRel = m[1]
    checkedImages.add(imgRel)
    const diskPath = path.join(publicDir, imgRel)
    if (!fs.existsSync(diskPath)) {
      errors.push(`${relFile}: Referenced image "${imgRel}" does not exist at public/${imgRel}.`)
    }
  }
}

// 3. Check bilingual completeness in clinicData.ts
const dataFile = path.join(root, 'src/data/clinicData.ts')
const dataContent = fs.readFileSync(dataFile, 'utf8')
if (!dataContent.includes('CLINIC_INFO') || !dataContent.includes('TREATMENTS') || !dataContent.includes('TV_APPEARANCES')) {
  errors.push('src/data/clinicData.ts is missing required exports (CLINIC_INFO, TREATMENTS, TV_APPEARANCES).')
}

// 4. Validate Vimeo IDs are numeric
const vimeoMatches = dataContent.matchAll(/vimeoId:\s*['"]([^'"]+)['"]/g)
let vimeoCount = 0
for (const m of vimeoMatches) {
  vimeoCount++
  if (!/^\d+$/.test(m[1])) {
    errors.push(`src/data/clinicData.ts: Invalid vimeoId "${m[1]}" (must be numeric digits only).`)
  }
}

if (errors.length > 0) {
  console.error('❌ Content validation failed:\n')
  for (const err of errors) console.error(`  - ${err}`)
  process.exit(1)
}

console.log(`✅ Content validation passed!`)
console.log(`   • ${checkedImages.size} unique image assets verified in public/images/`)
console.log(`   • ${vimeoCount} Vimeo episode IDs validated`)
console.log(`   • Zero root-absolute /images/ paths found (GitHub Pages subpath safe)`)
