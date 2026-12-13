# Dr Cure Physiotherapy Centre — Website

Bilingual (English & Traditional Chinese) website for **Dr Cure Musculoskeletal Pain & Sports Injury Physiotherapy Centre (醫理博士肌骼痛症及運動創傷物理治療中心)** in Central, Hong Kong.

- **Stack**: React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + Lucide Icons
- **Hosting**: Automated static deployment via **GitHub Pages** (`.github/workflows/deploy-pages.yml`)
- **AI Content Skill**: Includes `.agents/skills/update-clinic-content/SKILL.md` so AI coding agents can safely update bilingual copy, images, TV episodes, lectures, and treatments with automated validation.

## Quick Start

```bash
npm install
npm run dev
```

## Updating Clinic Content

All bilingual content is centralized in `src/data/clinicData.ts`, and images live under `public/images/`.

If using Antigravity (or another agent reading `.agents/skills/`), simply ask in plain English or Chinese (e.g., *"Add a new TV episode to TV Sharing"* or *"Update Saturday opening hours"*). The `update-clinic-content` skill guides the exact file edits, validation, and deployment.

To validate and build manually:

```bash
npm run validate
npm run build
```

Push to `main` to trigger an automatic GitHub Pages deployment.

## Connecting a Custom Domain (`physioalex.com`)

1. In GitHub: **Settings → Pages → Custom domain**, enter `physioalex.com` and enable **Enforce HTTPS**.
2. At your DNS provider, point `physioalex.com` (`A` records) to GitHub Pages IPs (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and `www` (`CNAME`) to `kenhung-hk.github.io`.
3. Optionally add a `public/CNAME` file containing `physioalex.com`.
