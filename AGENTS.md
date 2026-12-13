# AGENTS.md — Dr Cure Physiotherapy Centre Website

This repository is the production codebase for **Dr Cure Musculoskeletal Pain & Sports Injury Physiotherapy Centre (醫理博士肌骼痛症及運動創傷物理治療中心)** in Central, Hong Kong.

- **Repository**: `kenhung-hk/physioalex-website`
- **Live Site (GitHub Pages)**: https://kenhung-hk.github.io/physioalex-website/
- **Stack**: React 18 · TypeScript · Vite 6 · Tailwind CSS v4 · Lucide React
- **Deployment**: Automated via GitHub Actions (`.github/workflows/deploy-pages.yml`) on every push to `main`.

---

## 1. Skills & Content Updates

Whenever the user asks to update clinic copy, hours, contact details, Dr. Alex Chan's qualifications/certificates, services, treatments/equipment, TV episodes (Vimeo), lectures, or clinic/workshop photos:

1. **Read and follow** `.agents/skills/update-clinic-content/SKILL.md`.
2. **Edit the single source of truth** at `src/data/clinicData.ts` (and place new images inside `public/images/`).
3. **Validate and build** before committing:
   ```bash
   npm run validate
   npm run build
   ```

---

## 2. Repository Architecture

```text
.
├── .agents/skills/update-clinic-content/
│   ├── SKILL.md                       # Step-by-step runbook for bilingual content & media updates
│   └── scripts/validate-content.mjs   # Verifies image files, Vimeo IDs, and GitHub Pages paths
├── .github/workflows/
│   └── deploy-pages.yml               # CI: npm ci -> npm run validate -> npm run build -> Pages deploy
├── public/images/                     # Static media (MUST be referenced as 'images/...', no leading '/')
│   ├── brand/                         # Logo mark & original banner archive
│   ├── clinic/                        # Reception, treatment room, action collage
│   ├── gallery/                       # Full-resolution workshop & clinical photos
│   ├── links/                         # Partner logos (AADUM)
│   ├── philosophy/                    # Original 8 clinical philosophy visual cards
│   ├── physio/                        # Dr. Alex Chan clinical action photos
│   └── treatments/                    # 11 treatment & equipment device photos
├── src/
│   ├── App.tsx                        # Page root & EN/繁中 language state
│   ├── index.css                      # Tailwind v4 entry, font tokens, subtle architectural patterns
│   ├── data/clinicData.ts             # ALL bilingual clinic copy, credentials, treatments, TV & gallery data
│   └── components/
│       ├── BrandMark.tsx              # Transparent SVG Dr Cure wave emblem
│       ├── Navbar.tsx                 # Utility strip, EN/繁中 toggle, sticky nav & mobile drawer
│       ├── HeroSection.tsx            # Hero split layout, live ultrasound showcase, 4 trust cards
│       ├── ClinicPhilosophySection.tsx # Why Choose Us, 3-step pathway, expandable 8-card lightbox
│       ├── PhysioSection.tsx          # Dr. Alex Chan bio, action photos & tabbed credentials
│       ├── ServicesSection.tsx        # 3 patient specialties + Spartan Race / fieldside feature banner
│       ├── TreatmentsSection.tsx      # 11 treatments with category filters & normalized framing
│       ├── MediaAndEducationSection.tsx # 9 Vimeo TV modals, lecture highlights & 12-photo lightbox
│       ├── ContactSection.tsx         # Clinic details, OpenStreetMap embed, WhatsApp booking form, links
│       └── Footer.tsx                 # 3-column clinic footer + floating WhatsApp quick-book button
├── index.html                         # Google Fonts (Plus Jakarta Sans, Noto Sans TC, Cormorant Garamond)
└── vite.config.ts                     # Vite config with `base: './'` for GitHub Pages compatibility
```

---

## 3. Non-Negotiable Engineering & Design Guardrails

1. **GitHub Pages Subpath Safety**:
   - Keep `base: './'` in `vite.config.ts`.
   - **Never** use root-absolute `/images/...` paths in `src/` or `index.html`. Always use relative `'images/...'` so assets load identically on `https://<user>.github.io/<repo>/`, custom domains (`https://physioalex.com/`), and localhost.
2. **Bilingual Parity (`en` & `zh`)**:
   - Every user-facing text entry uses `{ en: string, zh: string }` (`BilingualText`). Use natural **Hong Kong Traditional Chinese (繁體中文)**—avoid Simplified Chinese or machine-literal phrasing.
   - Keep `CLINIC_INFO.whatsappNumber` (`'85296395826'`) and `CLINIC_INFO.whatsappUrl` (`'https://wa.me/85296395826'`) synchronized across all booking links and the contact form.
3. **Brand & Visual System**:
   - Ground: Warm Porcelain `#FAF9F6` · Surface: `#FFFFFF` · Warm Stone/Oak Tint: `#F3EFE8` / `#B08D57` · Primary Deep Teal: `#0B4F5C` / `#083B45` · Soft Aqua Tint: `#E7F4F6` · Ink: Slate `#0F172A` / `#475569`.
   - Maintain calm, high-trust medical-editorial polish—no dated pastel gradients or cluttered walls of inline bilingual text.
4. **Responsive & UX Invariants**:
   - Zero horizontal overflow down to `360px` mobile width (`overflow-x-clip` on root + flexible `min-w-0` navbar brand lockup).
   - Single-line desktop navbar from `lg` (`1024px+`); mobile drawer below `lg`.
   - Keep generous bottom padding on `Footer.tsx` (`pb-24 sm:pb-16`) so the floating WhatsApp button never overlaps footer links.
   - Modals and lightboxes must stay keyboard-accessible (`Escape` to close, `ArrowLeft` / `ArrowRight` for galleries).
   - Vimeo TV embeds are lazy-loaded inside the modal only when clicked (never mount 9 iframes on page load).
5. **Security (Public Repository)**:
   - This repository is **public** to support free GitHub Pages hosting. **Never** commit SSH keys, `.env` files, personal access tokens, or private patient data.

---

## 4. Standard Verification & Deploy Workflow

Before pushing any change to `main`:

```bash
# 1. Verify all image references, relative paths, and numeric Vimeo IDs
npm run validate

# 2. Verify TypeScript types and Vite production bundle
npm run build

# 3. (Recommended for UI/layout edits) Preview locally at desktop (1280px) & mobile (390px / 360px)
npm run dev
```

When ready to publish:

```bash
git status
git add .
git commit -m "content: <concise description>"
git push origin main
```

GitHub Actions (`.github/workflows/deploy-pages.yml`) will re-run `npm run validate`, build `dist/`, and publish automatically to https://kenhung-hk.github.io/physioalex-website/.
