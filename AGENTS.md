# Dr Cure Physiotherapy Centre — Website Agent Guide

This repository hosts the bilingual (English & Traditional Chinese) website for **Dr Cure Musculoskeletal Pain & Sports Injury Physiotherapy Centre (醫理博士肌骼痛症及運動創傷物理治療中心)**, deployed automatically to **GitHub Pages** on push to `main`.

## Content Updates
Always load and follow the workspace skill at `.agents/skills/update-clinic-content/SKILL.md` whenever asked to update clinic info, hours, Dr. Alex Chan's bio/credentials, services, treatments/equipment, TV episodes, lectures, or gallery images.

## Key Rules
- **Single Source of Truth**: Keep all clinic copy and structured data in `src/data/clinicData.ts` with matching `en` and `zh` translations.
- **GitHub Pages Subpath Safety**: Keep `base: './'` in `vite.config.ts` and reference static assets in `public/images/` as relative paths (`images/...` with no leading `/`).
- **Design System**: Warm porcelain `#FAF9F6` ground, deep clinical teal `#0B4F5C` / `#083B45`, warm oak `#B08D57` accent, and crisp `Plus Jakarta Sans` + `Noto Sans TC` typography.
- **Pre-Push Verification**: Always run `npm run validate` and `npm run build` before committing and pushing to `main`.
