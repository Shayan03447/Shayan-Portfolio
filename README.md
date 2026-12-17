# Shayan – AI Automation Engineer

Personal portfolio of Shayan, an AI automation and full-stack AI engineer based in Lahore, Pakistan, working with clients worldwide.

I build AI agents, RAG assistants, n8n workflow automations and complete AI products, from the data and model to the interface and deployment.

## What's on the site

- **Portfolio:** projects with links to their source code on GitHub
- **Case studies:** nine write-ups covering the problem, the approach, the stack and the results, including:
  - a multi-salon AI booking assistant
  - an influencer matching engine
  - an LLM cost optimization framework
  - outbound AI calling
  - an HR automation system
  - a RAG research explorer
  - an e-commerce scraper
  - a facial emotion recognition model
- **Blog:** notes on RAG, AI agents and automation
- **Contact:** a form that emails me directly

## Tech

- React 19, TypeScript and Vite
- React Router
- GSAP for the scroll and text animations
- Bootstrap for the layout grid

All content (projects, case studies, blog posts) lives in plain TypeScript files in `src/content/`, so there is no database or backend to run.

## Run it locally

```bash
npm install
npm run dev      # development server on http://localhost:5173
npm run build    # production build in dist/
```

## Add a case study or project

1. Add an entry to `src/content/caseStudies.ts` or `src/content/projects.ts`, following the existing ones.
2. Put the card and hero images in `public/assets/imgs/case-studies/`.
3. Run `npm run build` to check it, then push. The new page appears at `/case-studies/<slug>`.

## Contact

- Email: shayanali03447@gmail.com
- GitHub: [Shayan03447](https://github.com/Shayan03447)

The visual design is based on a licensed GSAP portfolio template, customised and rebuilt around my own work.
