# Pemuda UMNO Bahagian Padang Rengas - Official Website

A high-performance, modular, and multilingual static website built with **Astro**. This site is designed to be mobile-first to ensure accessibility for all residents of Padang Rengas, featuring a premium dark aesthetic and interactive organizational tools.

## 🚀 Features

-   **Multilingual Support:** Native support for Malay (Default) and English.
-   **Content Collections:** Manage articles, scholarships, and FAQs using Markdown.
-   **Interactive Org Chart:** Dynamic leadership chart with SVG connectors.
-   **Directory Filtering:** Easy-to-use search and filter for branch leadership.
-   **Fast & Accessible:** Optimized for rural data connections and small screens.

---

## 🛠️ Local Development

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (v18.14.1 or higher).

### 2. Installation
```bash
npm install
```

### 3. Run Locally
```bash
npm run dev
```
Open [http://localhost:4321](http://localhost:4321) to view the site.

---

## 📁 Project Structure

```text
/
├── src/
│   ├── components/       # Reusable UI components (Navbar, Footer, OrgChart, etc.)
│   ├── content/          # Markdown content managed via collections
│   │   ├── achievements/ # Party achievements/milestones
│   │   ├── articles/     # News and blog posts
│   │   ├── faq/          # Frequently Asked Questions
│   │   └── scholarships/ # Education and aid opportunities
│   ├── i18n/             # Internationalization (ms, en) logic and strings
│   ├── layouts/          # Page wrappers (BaseLayout, ArticleLayout)
│   ├── pages/            # Website routing
│   │   ├── [lang]/       # Dynamic routes for translated pages
│   │   └── ...           # Static routes (Malay by default)
│   └── styles/           # Global CSS variables and core styling
├── public/               # Static assets (images, logos, icons)
└── astro.config.mjs      # Astro configuration and i18n settings
```

---

## ✍️ Maintenance Guide

### 1. Content Management (Markdown)
The website uses **Astro Content Collections**. All files are in `src/content/`.

#### Adding an Article
Create a `.md` file in `src/content/articles/`:
```markdown
---
title: "Tajuk Artikel"
description: "Ringkasan ringkas artikel"
pubDate: 2026-05-01
author: "Admin"
lang: "ms" # or "en"
---
# Isi Kandungan
Tulis artikel anda di sini menggunakan Markdown.
```

#### Adding FAQ or Scholarships
Follow the same pattern in their respective folders. Ensure the `lang` field matches the intended language.

### 2. Updating Leadership (Directory)
The branch leadership list is managed in `src/components/Directory.astro`.
- Locate the `leaders` array at the top of the file.
- Update the name, role, or phone number.
- The `tag` field is used for filtering buttons.

### 3. Updating the Org Chart
The main committee structure is in `src/components/OrgChart.astro`.
- This is a visual component using HTML/CSS and an SVG connector script.
- Modify the `org-node` divs to update names and roles.
- To add photos, replace the `org-photo-placeholder` with an `<img>` tag pointing to `public/images/`.

### 4. Managing Translations (i18n)
- **UI Labels:** Navigation menu items, buttons, and section titles are in `src/i18n/ui.ts`.
- **Page Content:** Translated pages are in `src/pages/[lang]/`. For example, `src/pages/tentang.astro` (Malay) has a counterpart in `src/pages/en/tentang.astro`.

---

## 🚢 Deployment (GitHub Pages)

The site is configured to deploy to GitHub Pages as a subdirectory: `/pemuda-061-website/`.

1. **Commit & Push** your changes to the `main` branch.
2. The **GitHub Action** will automatically trigger.
3. If changing the repository name, remember to update the `base` and `site` fields in `astro.config.mjs`.

---

## 🎨 Styling
Global styles (colors, fonts, animations) are managed in `src/styles/global.css`.
- **Colors:** Uses CSS variables (e.g., `--red`, `--bg-primary`).
- **Typography:** Uses Inter (Body) and Satoshi/Clash Display (Headers).
