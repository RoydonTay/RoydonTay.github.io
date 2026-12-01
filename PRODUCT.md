# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Primary visitors (inferred from repository copy; priority order unconfirmed): prospective employers, technical recruiters, engineering hiring managers, and research collaborators evaluating Roydon Tay Kaiying for AI/ML Engineering, Data Science, or Applied AI Research roles.
- Visitor job: quickly verify hands-on engineering and research depth across past roles and projects, inspect technical skills, download his resume, and initiate contact.

## Product Purpose

Personal portfolio website for Roydon Tay Kaiying (Data Science and Analytics undergraduate with a minor in Computer Science at the National University of Singapore) hosted at `RoydonTay.github.io`. It presents his professional experience, applied AI/ML projects, and technical stack, and provides direct pathways to download `resume.pdf` or connect via email, LinkedIn, and GitHub.

## Positioning

"Practical AI builder with a research habit" (confirmed) — bridging production ML and recommender engineering (online A/B-tested ranking models, RQ-VAE semantic IDs, multilingual RAG, and deployed agentic chatbots) with applied LLM and agent research (self-evolution loops, ablation studies, and academic paper co-authorship).

## Operating Context

Static single-page React + Vite web application built to `dist/` (`base: "./"`) and deployed to GitHub Pages via `.github/workflows/deploy.yml`. Visitors navigate across five sections (`Hero`, `About`, `Experience`, `Projects`, `Skills`), toggle between light and dark color schemes (persisted in `localStorage`), download `public/resume.pdf`, or follow external contact/profile links.

## Capabilities and Constraints

- **Confirmed implementation structure:** Single-page layout (`Navbar` with `ThemeToggle`, `Hero`, `About`, `ExperienceSection`, `ProjectsSection`, `SkillsSection`, `Footer`) backed by structured content modules in `src/content/` (`experiences.js`, `projects.js`, `skills.js`).
- **Technical constraints:** Client-side static hosting on GitHub Pages (`public/.nojekyll`); no backend runtime or database.
- **Open / undecided product facts (unconfirmed during init):**
  - Primary audience priority (full-time AI/ML industry hiring vs. research lab/academic evaluation vs. general networking).
  - Status of `src/assets/image.jpeg` (currently referenced as `headshotPlaceholder` with alt text `"Placeholder headshot for Roydon Tay"` in `src/components/Hero.jsx`).
  - Whether empty `github` and `demo` URLs in `src/content/projects.js` and the unlinked CIKM 2026 `AuGR` submission in `src/content/experiences.js` will receive public links later or stay unlinked.
  - Whether existing light/dark theme support and current section structure/copy are binding commitments for future work.

## Brand Commitments

- **Identity:** Roydon Tay Kaiying (`RT` mark / `Roydon Tay` in `Navbar`, `Roydon Tay Kaiying` in `<title>` and `Footer`).
- **Voice:** Direct, concise, technically specific engineering and research prose without marketing fluff.

## Evidence on Hand

- `public/resume.pdf` — downloadable resume linked from the Hero CTA.
- `src/content/experiences.js` — four internships:
  - **DSO** (AI Researcher Intern, May 2026 – Present): unified framework for LLM self-evolution loops in agentic harness engineering, experimental pipelines, and ablation studies.
  - **Shopee** (Algorithm Engineer Intern, Jan 2026 – May 2026): recommendation architectures for customer service chatbot with online A/B test gains, RQ-VAE discrete semantic IDs, and CIKM 2026 Applied Research Track submission co-authorship on `AuGR`.
  - **Synapxe** (AI Engineer Intern, Dec 2024 – Jul 2025): HealthHub AI multilingual RAG chatbot, vaccination eligibility & appointment booking agentic chatbot (showcased at AI Accelerate 2025), and automated evaluation/trace observability pipelines.
  - **PSA BDP** (Data Science Intern, May 2024 – Aug 2024): Harmonized Tariff System text-vector retrieval + reranker search tool and LLM data validation workflow.
- `src/content/projects.js` — three entries: *MediLite* (SFT + GRPO medical chatbot), *Computer Vision for Liquid Volume Estimation* (`0.91` R-squared in evaluation), and *NUS Statistics and Data Science Society - Workshops Executive*.
- `src/content/skills.js` — categorized skills across `Programming / Data`, `Machine Learning / AI`, and `Tools`.
- `src/assets/image.jpeg` — portrait image currently labeled as placeholder headshot in `src/components/Hero.jsx`.
- **Absences not to fabricate:** `src/content/projects.js` has empty `github` and `demo` URLs (`""`), no paper URL exists for the CIKM 2026 `AuGR` submission, and no client testimonials or additional metrics exist in the repository. Future work must not invent links, quotes, or unverified claims.

## Product Principles

1. Lead with verifiable engineering and research substance over generic portfolio slogans.
2. Highlight the connection between applied research rigor and production AI/ML delivery.
3. Never fabricate project links, paper links, metrics, or testimonials where evidence is absent.
4. Keep resume download and contact channels (`resume.pdf`, LinkedIn, GitHub, email) effortless to reach.
