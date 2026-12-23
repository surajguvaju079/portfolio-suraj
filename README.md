# Suraj Guvaju — Portfolio & CV library

A Next.js portfolio with a filterable project gallery, individual engineering case studies, and four role-specific CVs. Existing GhostTag app links, legal pages, and Pocket Workshop privacy content are retained.

## Development

```sh
npm install
npm run dev
```

## Production checks

```sh
npm run build -- --webpack
npm start
```

The build type-checks the application and generates the portfolio, 14 case studies, the CV library, and four printable CV pages. Fonts and project imagery are served locally.

## Content

- `src/lib/portfolio.ts`: identity, contact links, project details, experience, skills, and workshop archive.
- `src/lib/resumes.ts`: website CV page content and education.
- `docs/application-cv-content.json`: current full-stack and app application documents, including owner-corrected employment details and direct deployment/Google Play links.
- `docs/application-cv-verification.json`: source provenance, URL checks, and document validation for those application CVs.
- `docs/portfolio-sources.json`: master-CV provenance, repository review, screenshot origins, and scope notes.
- `public/projects/`: genuine project/browser/gameplay captures. Abstract visuals are labelled engineering overviews.
- `public/cv/`: ready-to-send PDFs, editable Word documents, plain-text copies, and a combined download pack.
- `public/resume.pdf`: compatibility copy of the full-stack CV for old download links.

Career facts follow the user-supplied master CV. Professional contributions, academic work, early-stage projects, and deployed environments have explicit scope. Do not reintroduce placeholder testimonials, invented metrics, unsupported skills, or claims that template deployment workflows are operating infrastructure.

## Regenerate CV documents and run browser checks

Build the site first. The export script uses Python Playwright and an installed Chromium browser. The browser/export dependency is development tooling, not a production dependency:

```sh
python3 -m pip install playwright python-docx reportlab pypdf
python3 -m playwright install chromium
npm run build -- --webpack
python3 scripts/portfolio-browser.py
python3 scripts/generate-application-cvs.py
```

If needed, point `PORTFOLIO_CHROMIUM` at an existing Chromium executable. The script starts an owned production server on `127.0.0.1:3100`, exercises the gallery, checks local routes and mobile navigation, exports the four CVs, creates the download ZIP, and shuts down that server. QA screenshots and the report go to `/tmp/portfolio-qa` by default; override with `PORTFOLIO_QA_DIR`.

The application exporter must run last: it produces the current full-stack and app documents from `docs/application-cv-content.json`, with clickable hyperlinks in both PDF and Word. It also updates `public/resume.pdf` and `Suraj-Guvaju-Developer-CVs.zip`. The broader browser exporter renders the website CV content, so running it alone will replace those two current application documents with the website versions.

The PDFs use selectable text in a single-column A4 layout. Browser printing hides site navigation and controls. The Word copies are intentionally simple and editable; pagination can vary between Word processors. CV files are committed exports: regenerate them after changing CV content or print styling.

## Publishing

This change updates the existing repository. It does not change hosting providers or automatically publish the site. Use the repository’s existing deployment process after reviewing the changes. Dynamic GhostTag invite and Android association routes require a server-capable Next.js host.
