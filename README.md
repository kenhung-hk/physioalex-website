# Dr Cure Physiotherapy Centre — Website

Bilingual (**English & Traditional Chinese / 繁體中文**) website for **Dr Cure Musculoskeletal Pain & Sports Injury Physiotherapy Centre (醫理博士肌骼痛症及運動創傷物理治療中心)** in Central, Hong Kong.

- **Live Website (GitHub Pages)**: https://kenhung-hk.github.io/physioalex-website/
- **Repository**: https://github.com/kenhung-hk/physioalex-website
- **Clinic Location**: Rm 509, 5/F, China Insurance Group Building, 141 Des Voeux Road Central, Hong Kong (2-min walk from Sheung Wan MTR Exit E3)

---

## Highlights & Features

- **Clean Bilingual Toggle (`EN` / `繁中`)**: Instant full-site language switching across navigation, copy, credentials, treatments, media, booking form, and footer.
- **Interactive Care Pathway & Philosophy Guide**: 3-step clinical journey (*Assessment → Explanation → Targeted Treatment*) plus an expandable lightbox of the clinic's original 8 treatment philosophy visual cards.
- **Consultant Profile (`Dr. Alex Chan`)**: Action ultrasound photography paired with tabbed Quotable Qualifications (6) and International Ultrasound & Dry Needling Certificates (9).
- **Filterable Treatments & Equipment (11 Modalities)**: Uniform cards filterable by *Diagnostics*, *Manual & Needling*, *Advanced Modalities*, and *Spinal & Foot Rehab*.
- **TV Sharing, Lectures & Gallery**: 9 RTHK/TVB broadcasts playable via on-demand Vimeo modals (fast initial load), academic teaching highlights (60+ lectures/workshops), and a 12-photo full-resolution lightbox gallery.
- **Zero-Backend WhatsApp & Email Booking**: Validated appointment form that generates a pre-filled WhatsApp message to `+852 9639 5826` with an inline copy/direct-link fallback, plus an interactive OpenStreetMap location view and Google Maps directions.
- **Mobile-Verified**: Tested at `360×780`, `390×844`, and `1280×800` with zero horizontal overflow and keyboard-accessible modals (`Esc`, `←`, `→`).

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| Framework | React 18 + TypeScript |
| Bundler | Vite 6 (`base: './'` for subpath & custom-domain safety) |
| Styling | Tailwind CSS v4 + `Plus Jakarta Sans` / `Noto Sans TC` / `Cormorant Garamond` |
| Icons | `lucide-react` + custom transparent SVG `BrandMark` |
| Hosting / CI | GitHub Pages via `.github/workflows/deploy-pages.yml` |

---

## Local Development

```bash
npm install
npm run dev
```

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server (`http://localhost:5173`) |
| `npm run validate` | Verify all `images/...` paths exist, Vimeo IDs are numeric, and no root-absolute `/images/` paths exist |
| `npm run build` | Run TypeScript typecheck (`tsc -b`) and production Vite build into `dist/` |
| `npm run preview` | Preview the production `dist/` build locally |

---

## Updating Content (Human or AI Agent)

All bilingual content lives in **`src/data/clinicData.ts`** and static photos live in **`public/images/`**.

### Using an AI Agent (Recommended)
This repository ships with:
- **[`AGENTS.md`](./AGENTS.md)** — architecture, design tokens, and safety invariants.
- **[`.agents/skills/update-clinic-content/SKILL.md`](./.agents/skills/update-clinic-content/SKILL.md)** — step-by-step runbook for updating clinic info, adding TV episodes, adding treatments/equipment, or uploading new workshop photos.

Simply ask your AI agent in English or Chinese (e.g., *"Add a new TVB episode from Vimeo ID 123456789"* or *"Update Saturday opening hours to 9:00am–6:00pm"*), and it will edit `src/data/clinicData.ts`, run `npm run validate && npm run build`, and push to `main`.

### Manual Editing Rules
1. Update **both** `en` and `zh` fields in `src/data/clinicData.ts`.
2. Save new images in `public/images/<folder>/` with lowercase hyphenated filenames and reference them **without** a leading slash (e.g., `'images/gallery/workshop-2026.jpg'`).
3. Run `npm run validate && npm run build` before committing.

---

## Automated Deployment (GitHub Pages)

Every push to `main` triggers **`.github/workflows/deploy-pages.yml`**, which:
1. Installs dependencies (`npm ci`)
2. Runs `npm run validate`
3. Builds `dist/` (`npm run build`)
4. Publishes `dist/` to GitHub Pages (you can also trigger a manual deploy from the **Actions** tab via `workflow_dispatch`).

---

## Connecting a Custom Domain (`physioalex.com`)

1. In GitHub, go to **Settings → Pages → Custom domain**, enter `physioalex.com`, and enable **Enforce HTTPS**.
2. At your DNS registrar, configure:
   - **`A` records** for `@` (`physioalex.com`):
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - **`CNAME` record** for `www` → `kenhung-hk.github.io`
3. Add a `public/CNAME` file containing a single line `physioalex.com` so future GitHub Actions deploys preserve the custom domain automatically.
