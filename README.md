# Thanish Mohamed K — Developer Portfolio

A premium, dark-themed personal portfolio built with **React + Vite + Tailwind CSS + Framer Motion + Lucide React**.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (default: http://localhost:5173).

## Build for production

```bash
npm run build
```

The production build is output to `dist/`. Serve it with any static host
(e.g. `npx serve dist`, Netlify, Vercel, GitHub Pages).

## Project structure

```
src/
  components/        Navbar, Hero, About, Skills, Experience, Projects,
                     ProfessionalAreas, Education, Certifications,
                     Contact, Footer, SectionHeading
  data/
    portfolioData.js ← ALL personal content lives here (edit this file
                       to update name, skills, projects, links, etc.)
  App.jsx
  main.jsx
  index.css
public/
  resume.pdf         ← downloadable resume (served at /resume.pdf)
```

## Updating content

Everything editable — name, tagline, skills, experience, projects, education,
certifications, social links, and the resume path — is centralized in
`src/data/portfolioData.js`. Project GitHub links are only shown when a real
URL is set in the data file (`null` hides the link).

## Notes

- The contact form uses a `mailto:` link because no backend/email service is
  configured. Submitting opens the visitor's email app with the message
  pre-filled — no data is stored on the site.
- Skill levels use honest labels (Primary / Working Experience / Familiar)
  instead of percentages.

## Accessibility and interaction

- Keyboard-visible focus styles, a skip link, and labeled controls.
- Project details support Escape to close, a focus trap, and focus restoration.
- Animations respect the operating system's reduced-motion preference.
- Responsive navigation includes an accessible menu toggle and active-section highlighting.
- Project visuals are clearly labeled **feature illustrations**, not screenshots.

## Before publishing

- Confirm the employment period in `experience[0]`. It currently uses the supplied
  start date, **15 Dec 2025**, with **Present** because the role was described as current.
  Company, period, and responsibilities remain editable in `portfolioData.js`.
- Replace `public/resume.pdf` whenever your resume changes, preserving its filename.
- This configuration assumes deployment at a domain root. For a subdirectory
  deployment, set Vite's `base` and update the resume path accordingly.
- Once you have a production URL, you may add a canonical URL and a social-sharing image
  to `index.html`. Neither is fabricated in the current source.
- To send messages without an email client, connect a real backend or email service
  and replace the `mailto:` handler in `Contact.jsx`.

## Checks

```bash
npm run lint
npm run build
npm run preview -- --host 0.0.0.0
```

Development dependencies and build output are intentionally excluded from the source ZIP.
Run `npm install` after extracting. Node.js 20.19+ or 22.12+ is recommended for Vite.
