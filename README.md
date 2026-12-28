# S M Zubayer Portfolio

A React portfolio for JavaScript-focused full-stack development, with professional project case studies and a separate personal Family Management System showcase.

## Run locally

```sh
npm install
npm start
```

Use the project's existing dependencies when they are already installed. The application uses React 18, React Router 6, Framer Motion and Tailwind CSS.

## Production build and preview

```sh
npm run build
node scripts/preview.cjs
```

The preview serves the production build at `http://127.0.0.1:4789`. Set the `PORT` environment variable to use a different local port. The preview binds only to this computer. It supports the same single-page application route fallback as `public/_redirects` on Netlify.

## Update the content

- `src/Data/portfolioData.js` is the source for current project details, repository and live links, technology lists and skill groups.
- `src/components/portfolio/PortfolioHome.jsx` contains the homepage sections and contact interface.
- `src/components/portfolio/ProjectDetail.jsx` renders each `/projects/:slug` case study, grouped main capabilities, workflow, filtered screenshot gallery and previous/next image dialog.
- `src/components/portfolio/Layout.jsx` provides the shared navigation, scroll behavior and footer.
- `src/portfolio.css` contains the responsive design and reduced-motion styles.
- `src/assets/selected-work/` contains the supplied project screenshots and CV portrait.
- `public/resume.pdf` is the current original-format CV; `public/resume-ats.pdf` is the ATS version.

The homepage initially shows five professional projects, with Online Printer fifth. Category filters and “More from my workbench” expose additional work. Family Management is explicitly a personal project in active development and is not associated with the employer.

Existing customer, attendance, printing, task, commerce and printer-app URLs continue to open their case studies. Earlier school, export/import and other legacy routes remain available but are not part of the main professional showcase.

Keep these CV “See more” paths unchanged: `/Customer_Management_System`, `/Task_Management_System`, `/WowoMart_Management_System` and `/GrozzieeApp`. Keep the current Netlify hostname when deploying an update.

Both bundled CVs have four pages and a portfolio “See more” link for all ten projects. The four older links above retain their exact paths. The newer Warehouse ERP, AI Customer Service, THT ERP, Face Attendance, Online Printer and Family Management links use their existing `/projects/:slug` routes. Source and live-website links remain available alongside the case-study links.

## Deploy to the existing Netlify project

The production address is `https://s-m-zubayer-portfolio.netlify.app/`. `netlify.toml` sets Node.js 24, `npm run build` and the `build` publish directory. The existing `public/_redirects` file provides the SPA fallback needed by the CV links.

For Git-based deployment, use the `main` branch of `S-M-ZUBAYER/My-porfolio` with this existing Netlify project. For manual deployment, upload the contents of the generated `build` folder, including `_redirects`, `resume.pdf`, `resume-ats.pdf` and the `static` folder, to this same project. The hostname and résumé download paths remain stable.

All ten current projects have role/contribution, audience, goal, grouped main features, technologies and workflow information. The galleries are explicitly labeled as selected important interfaces, with additional screens and workflows in the applications. Fresh captures cover all six THT ERP modules and key Customer Management support, printer, content, catalog and device-administration interfaces. Family Management includes current local Bangla previews across membership, events, magazine publishing, an empty chat workspace, Qurbani setup, household coordination, governance and user guidance. Its previews exclude personal messages, contact details, medical information and financial records. Category filters help visitors browse the larger galleries. The phone-layout gallery illustrates the Grozziie mobile app while explicitly describing the contribution as backend work. Family Management remains a personal project in active development. Captured data and monitoring figures are illustrative snapshots, not performance guarantees.

## Contact and accessibility

The contact form retains the original Getform destination. Native required-field validation runs before submission; email, GitHub and LinkedIn links provide independent contact options. Local QA does not send messages through the form.

Animations respect the visitor's reduced-motion preference. Navigation supports keyboard use, Escape closes the mobile menu, and screenshot previews use a native modal dialog with keyboard focus handling.

## Content sources

Project descriptions and experience follow the latest supplied CV, repository descriptions and project documentation. RAG is presented as currently learning. Windows Server is included in the toolkit; Linux administration is not claimed.
