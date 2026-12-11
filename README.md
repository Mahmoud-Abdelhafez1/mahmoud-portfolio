# Mahmoud Mohamed Abdelhafez — Data Analyst Portfolio

Personal portfolio website for **Mahmoud Mohamed Abdelhafez** — Aspiring Data Analyst, second-year Computer Science & AI student (Data Science specialization) at Al-Azhar University, and Digital Egypt Pioneers Initiative (DEPI) Data Analytics trainee.

**Live Website:** <https://mahmoud-abdelhafez1.github.io/mahmoud-portfolio/>

---

## Featured Case Studies

1. **[Glossy For Her — Retail BI Capstone (DEPI)](https://github.com/Mahmoud-Abdelhafez1/glossy-for-her-sql-tableau-bi)** — SQL Server Star Schema, 13 T-SQL analytical scripts, semantic BI views, and a 4-page Tableau workbook (`5,481` retail invoices, `901,987 EGP` net sales, `21.35%` margin).
2. **[Power BI Superstore Sales & Profit Dashboard](https://github.com/Mahmoud-Abdelhafez1/power-bi-superstore-sales-dashboard)** — 6-page Star Schema Power BI report with DAX dynamic metric switching (`$2.30M` sales, `12.47%` profit margin, discount band & regional return diagnostics).
3. **[NYC Yellow Taxi / Uber Trip Analysis](https://github.com/Mahmoud-Abdelhafez1/nyc-taxi-uber-trip-analysis)** — Geospatial & fare validation across `100,000` records (`98,315` clean trips, `$1.60M` revenue, distance–fare `r = 0.95`, duration–fare `r = 0.85`).
4. **[Superstore Sales Analysis (Python EDA)](https://github.com/Mahmoud-Abdelhafez1/superstore-sales-analysis)** — Exploratory analysis across `9,994` retail records (`$2,297,200.86` sales, `$286,397.02` profit, category & discount analysis).
5. **[Central Superstore SQL Server Analytics](https://github.com/Mahmoud-Abdelhafez1/sql-server-superstore-analytics)** — 5-dimension SQL Server Star Schema, T-SQL analytical queries, and `pyodbc`/Matplotlib executive dashboard (`1,175` orders, `$501,239.75` sales).
6. **[Global Country Comparison — Power BI](https://github.com/Mahmoud-Abdelhafez1/power-bi-global-country-analysis)** — 6-page Power BI semantic model (`229` countries, `25+` DAX measures across GDP, health, energy, and trade).
7. **[Global Country Comparison — Tableau](https://github.com/Mahmoud-Abdelhafez1/tableau-global-country-analysis)** — 3 coordinated Tableau dashboards + Global Development Story ([Live on Tableau Public](https://public.tableau.com/views/Mini_Project_17928596175180/Map-GDPperCapita?:language=en-US&:display_count=n&:origin=viz_share_link)).

---

## Tech Stack & Structure

Built without external frontend frameworks using **semantic HTML5**, **modern CSS3 with design tokens**, and **Vanilla JavaScript** with progressive enhancement (all content and navigation remain functional if JavaScript is disabled).

```text
mahmoud-portfolio/
├── index.html                  # Main portfolio landing page
├── styles.css                  # Design tokens, responsive grids, and case-study styles
├── script.js                   # Navigation drawer, section tracking, project filters, gallery lightbox
├── .nojekyll                   # Direct static file serving on GitHub Pages
├── README.md
├── assets/
│   ├── favicon.svg             # Vector monogram icon
│   ├── profile.jpg             # Profile portrait
│   └── projects/               # Verified project dashboard & chart screenshots
└── projects/                   # Dedicated case-study pages for each project
    ├── glossy-for-her.html
    ├── power-bi-superstore.html
    ├── nyc-taxi-analysis.html
    ├── superstore-python-eda.html
    ├── sql-server-superstore.html
    ├── power-bi-country-comparison.html
    └── tableau-country-comparison.html
```

---

## Local Preview

Serve the repository folder over HTTP (for example using Python):

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.
