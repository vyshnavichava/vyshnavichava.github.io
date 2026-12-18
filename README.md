# Vyshnavi Chava — Portfolio

Personal portfolio website for **Vyshnavi Chava** featuring research, full-stack & machine learning projects from GitHub, the **Edutrack** Microsoft Azure internship, and an interactive skills matrix.

## Highlights

- **Classic Editorial Design**: Warm paper-and-ink light mode paired with a dark study theme (`localStorage` persisted).
- **Edutrack Internship Showcase**: Interactive tabs covering Overview & Impact, Azure Security & Governance (Azure AD, RBAC, Key Vault, Purview), and Data/BI Pipeline (Azure SQL, MySQL, Databricks, Power BI).
- **Interactive Project Explorer**: Category filtering, instant keyword search, featured/chronological sorting, and detailed Case Study modals.
- **Skills Matrix & Quick Palette**: Domain-filtered skills linked directly to shipped repositories, plus `Ctrl+K` / `/` quick navigation.

## Structure

- `index.html` — Semantic page structure and modals
- `styles.css` — Classic editorial theme, dark mode tokens, and responsive layout
- `data.js` — Verified project, internship, and skill metadata
- `app.js` — Interactive UI rendering, filtering, modals, and keyboard shortcuts

## Local Preview

Open `index.html` directly in a browser or serve locally:

```bash
python -m http.server 8080
```
