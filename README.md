# Pemuda UMNO Bahagian Padang Rengas - Official Website

A high-performance, modular, and multilingual static website built with **Astro**. This site is designed to be mobile-first to ensure accessibility for all residents of Padang Rengas, featuring a premium dark aesthetic and interactive organizational tools.

## 🚀 Features

-   **Modular Architecture:** Easy to add new sections or pages without breaking existing ones.
-   **Multilingual Support:** Native support for Malay (Default), English, Mandarin, and Tamil.
-   **Markdown-Powered:** Manage articles, scholarships, and FAQs using simple text files.
-   **Interactive Org Chart:** Dynamic leadership chart with SVG connectors.
-   **Mobile First:** Optimized for rural data connections and small screens.
-   **Fast Performance:** Ships zero JavaScript by default for lightning-fast loading.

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

## ✍️ Maintenance Guide

### How to Add a New Article
1. Create a new `.md` file in `src/content/articles/`.
2. Add the required "Frontmatter" at the top:
   ```markdown
   ---
   title: "Your Article Title"
   description: "Short summary of the article"
   pubDate: 2026-05-01
   author: "Your Name"
   lang: "ms"
   ---
   # Your Content Here
   ```
3. The site will automatically add it to the `/artikel` list.

### How to Add a Scholarship or Grant
1. Create a new `.md` file in `src/content/scholarships/`.
2. Add this structure:
   ```markdown
   ---
   title: "Biasiswa Pelajar 2026"
   provider: "Yayasan Perak"
   deadline: "30 Jun 2026"
   link: "https://example.com"
   lang: "ms"
   ---
   Add details about the scholarship here.
   ```

### How to Add an FAQ
1. Create a `.md` file in `src/content/faq/`.
2. Format:
   ```markdown
   ---
   question: "Your Question?"
   order: 1
   lang: "ms"
   ---
   Your Answer.
   ```

### How to Edit Branch Leaders (Directory)
1. Open `src/components/Directory.astro`.
2. Locate the `leaders` array in the script section (top of file).
3. Add or edit a leader object:
   ```javascript
   { name: "Nama Baru", role: "Ketua Pemuda", cawangan: "Nama Cawangan", phone: "60123456789", tag: "lain" }
   ```

---

## 🌍 Translation (i18n)

### UI Labels
To change button text, navigation labels, or titles across languages:
1. Open `src/i18n/ui.ts`.
2. Add your translations to the corresponding language object (`ms`, `en`, `zh`, or `ta`).

### Adding Pages in Different Languages
This site uses Astro's i18n routing.
-   Malay pages are in `src/pages/`.
-   Other languages are in `src/pages/[lang]/`.
-   Always use the `{translatePath('/your-link')}` helper in components to ensure the user stays in their selected language.

---

## 🚢 Deployment (GitHub Pages)

This project is configured for deployment as a subdirectory (e.g., `username.github.io/pemuda-061-website/`).

1. **Commit & Push** your changes to the `main` branch.
2. Ensure **GitHub Actions** is enabled in your repository settings under **Pages**.
3. Astro will automatically build and deploy the site.

---

## 📁 Project Structure

-   `src/components/`: Reusable UI parts (Nav, OrgChart, Footer).
-   `src/layouts/`: Base HTML templates.
-   `src/content/`: All Markdown data (Articles, FAQs, Achievements).
-   `src/pages/`: Website routing and page files.
-   `src/i18n/`: Translation logic and dictionary.
-   `public/`: Static assets like images and icons.
