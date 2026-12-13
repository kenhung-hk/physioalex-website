---
name: update-clinic-content
description: >-
  Update bilingual (English and Traditional Chinese) content, clinic hours,
  contact details, Dr. Alex Chan credentials, services, treatments/equipment,
  TV appearances (Vimeo), academic lectures, and clinic/gallery images on the
  Dr Cure Physiotherapy Centre website, validate all assets, and deploy via
  GitHub Pages. Use whenever the user asks to edit copy, add a new TV episode,
  add a workshop/lecture, add or replace a photo, update clinic hours/address/phone,
  or publish content updates to the live site.
---

# Update Clinic Content Runbook

All editable bilingual site content lives in a single typed source of truth:
- **Content Data**: `src/data/clinicData.ts`
- **Static Images**: `public/images/` (referenced as relative paths like `images/gallery/my-photo.jpg`, **never** with a leading `/` so GitHub Pages subpath hosting never breaks).

## Content Map (`src/data/clinicData.ts`)

| What to Update | Export Name | Image Folder (if applicable) |
| :--- | :--- | :--- |
| Clinic name, tagline, address, MTR exit, hours, phone, WhatsApp, email, Instagram, AADUM URL | `CLINIC_INFO` | `public/images/brand/`, `public/images/links/` |
| "Why choose us?" 3 core pillars | `WHY_CHOOSE_US` | `public/images/clinic/` |
| 3-step clinical pathway (Assessment / Explanation / Treatment) | `CARE_PATHWAY` | `public/images/physio/`, `public/images/clinic/` |
| Original 8 treatment philosophy visual cards | `PHILOSOPHY_CARDS` | `public/images/philosophy/` |
| Dr. Alex Chan bio, quotable qualifications, certificates | `DR_ALEX_PROFILE` | `public/images/physio/` |
| Patient service pillars & condition lists | `SERVICE_PILLARS` | `public/images/clinic/service-diagram.png` |
| Treatments & equipment cards (filterable by category) | `TREATMENTS` | `public/images/treatments/` |
| TV Sharing episodes (RTHK / TVB Vimeo embeds) | `TV_APPEARANCES` | *(Vimeo embed by `vimeoId`)* |
| Academic lectures & international workshops | `LECTURE_HIGHLIGHTS` | — |
| Workshop & clinic gallery photos | `GALLERY_PHOTOS` | `public/images/gallery/` |

## Step-by-Step Procedure

### 1. Prepare Images (if adding or replacing photos)
- Save images into the appropriate subfolder under `public/images/` using lowercase hyphenated filenames (no spaces or special characters), e.g., `public/images/gallery/hkcos-2026.jpg`.
- Reference the image in `src/data/clinicData.ts` **without** a leading slash: `'images/gallery/hkcos-2026.jpg'`.
- For **Treatments & Equipment** (`TREATMENTS`):
  - Use `imageFit: 'cover'` for full-bleed clinical photography.
  - Use `imageFit: 'contain'` for vertical/cutout equipment device photos on light backgrounds.
  - Set `category` to one of: `'diagnostics' | 'manual' | 'modalities' | 'rehab'`.

### 2. Edit Bilingual Copy (`src/data/clinicData.ts`)
- Every user-facing string uses `{ en: '...', zh: '...' }` (`BilingualText`). Always update **both** English (`en`) and Traditional Chinese (`zh`) so switching languages never leaves stale or mismatched text.
- For **TV Sharing** (`TV_APPEARANCES`):
  - Insert new episodes at the **top** of the array (reverse chronological order).
  - Extract only the numeric Vimeo ID (e.g., from `https://vimeo.com/1039613553` or `https://player.vimeo.com/video/1039613553` use `'1039613553'`).
- If updating the **WhatsApp number**, keep `CLINIC_INFO.whatsappNumber` (digits only, e.g., `'85296395826'`) and `CLINIC_INFO.whatsappUrl` (`'https://wa.me/85296395826'`) synchronized.
- If adding a new booking service option in the Contact form dropdown, also update `SERVICE_OPTIONS` in `src/components/ContactSection.tsx`.

### 3. Validate Content & Build
Run the content validator and production build before committing:

```bash
node .agents/skills/update-clinic-content/scripts/validate-content.mjs
npm run build
```

The validator checks:
1. No leading-slash `/images/...` paths exist in `src/` or `index.html` (protects GitHub Pages subpath hosting).
2. Every referenced `images/...` file exists inside `public/`.
3. TypeScript types and Vite production bundle compile cleanly.

### 4. Publish to GitHub Pages
Pushing to `main` automatically triggers `.github/workflows/deploy-pages.yml` to build and publish to GitHub Pages (typically live in ~30–60 seconds):

```bash
git status
git add .
git commit -m "content: <brief summary of update>"
git push origin main
```

Optionally verify the GitHub Actions run status:

```bash
gh run list --limit 3
```
