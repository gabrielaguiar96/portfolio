// Single source for the ATS-friendly CV (rendered to PDF and DOCX by cv/build-ats.mjs).
export const cv = {
  name: 'Gabriel Aguiar Fernandes',
  title: 'AI Builder | Product & Process Automation | People Operations Background',
  contact: [
    'Fortaleza, Brazil (UTC-3) | Open to remote',
    'gabrielaguiar96@gmail.com',
    'linkedin.com/in/gabriel-aguiar-fernandes',
    'github.com/gabrielaguiar96',
    'Portfolio: gabrielaguiar.app',
  ],
  links: {
    'gabrielaguiar96@gmail.com': 'mailto:gabrielaguiar96@gmail.com',
    'linkedin.com/in/gabriel-aguiar-fernandes': 'https://www.linkedin.com/in/gabriel-aguiar-fernandes',
    'github.com/gabrielaguiar96': 'https://github.com/gabrielaguiar96',
    'Portfolio: gabrielaguiar.app': 'https://gabrielaguiar.app',
  },
  summary:
    'AI builder with seven years in People Operations. Since March 2026 I design, build and run production software with AI coding agents, solo and end to end: a multi-tenant SaaS platform used by 15 healthcare units, a full HRIS for a remote company that grew to 200+ people, and an autonomous AI news site. I\'m also rebuilding Linea, a desktop lyrics app, as open source, and I help maintain xone, the Linux driver for Xbox controllers. I combine business process mapping with stakeholders and hands-on engineering in TypeScript, React, Next.js, PostgreSQL and Rust, plus LLM integration, CI/CD and cloud deployment.',
  experience: [
    {
      role: 'AI Builder (Independent)',
      org: 'Self-employed',
      where: 'Remote',
      when: 'Mar 2026 – Present',
      bullets: [
        'Design, build, deploy and maintain production software solo using AI coding agents (Claude Code, Codex, Cursor).',
        'Deliver By Evuli, a multi-tenant operations platform for a healthcare franchise network (client project, 15 units live).',
        'Run engineering with automated tests, gated CI/CD, zero-downtime blue/green deployments and encrypted backups.',
      ],
    },
    {
      role: 'People Operations Specialist',
      org: 'MoveUp Media',
      where: 'Remote, international',
      when: 'Mar 2025 – Sep 2026',
      bullets: [
        'Owned People Operations end to end (onboarding, offboarding, performance reviews, policies, compliance) through growth from ~50 to 200+ employees and restructuring to ~65.',
        'Designed and built MoveUp People, the company HRIS, while running the function: ATS, onboarding, performance, compensation, learning, org chart and self-service.',
        'Drove AI adoption in HR: AI candidate scoring, CV analysis, job description and candidate communication tools.',
        'Built internal tools: a Slack-integrated engagement league and an internal newsletter tool.',
      ],
    },
    {
      role: 'Talent Engagement Specialist',
      org: 'Diageo',
      where: 'Brazil and Latin America, hybrid',
      when: 'May 2024 – Feb 2025',
      bullets: [
        'Ran full-cycle, high-volume recruitment for the Brazil plant: hundreds of hires with a 1–2 week time-to-hire.',
        'Supported hiring in five Latin American countries and led diversity-focused attraction and employer branding.',
      ],
    },
    {
      role: 'HR Manager',
      org: 'Odds Scanner',
      where: 'Malta, remote',
      when: 'Nov 2021 – May 2024',
      bullets: [
        'First HR hire at 30 employees; built every People process from scratch as the company grew to 200+.',
        'Implemented the HRIS (Personio), recruitment lifecycle, onboarding, benefits, policies and engagement programs.',
      ],
    },
    {
      role: 'HR Assistant',
      org: 'Oowlish',
      where: 'Remote',
      when: '2020 – 2021',
      bullets: ['Admissions, terminations, benefits and timesheets. Earlier: Pedagogical Coordinator at CNA Idiomas (2019) and English teacher (2015 – 2019).'],
    },
  ],
  projects: [
    {
      name: 'By Evuli',
      meta: 'Multi-tenant SaaS for a healthcare franchise network | Live | byevuli.com.br',
      bullets: [
        'Replaced a spreadsheet CRM and manual daily updates with one WhatsApp-integrated platform covering onboarding, recruitment, CRM, finance and reporting.',
        'AI features: suggested replies, deal scoring, next-step planning, bank reconciliation.',
        'Tenant isolation enforced in PostgreSQL row-level security; payments (Asaas, Pix), invoicing (NFS-e) and Conta Azul integrations.',
        'Stack: Bun, Elysia, React 19, TanStack, PostgreSQL 17, Drizzle, Supabase, Docker, Caddy. 370+ migrations, 316 routes.',
      ],
    },
    {
      name: 'MoveUp People',
      meta: 'HRIS / internal People platform | Built at MoveUp Media',
      bullets: [
        'Mapped every HR workflow with stakeholders, redesigned it around automation, then built it.',
        'Integrations: Slack, Google, DocuSign, LinkedIn, OpenAI, Gemini. Security: gated production migrations, secret scanning, SQL linting.',
        'Stack: Next.js, React, TypeScript, Supabase, Vitest, Playwright, Docker, GitHub Actions. 105 pages, 644 API routes.',
      ],
    },
    {
      name: 'Sou Leão',
      meta: 'AI-automated sports news portal | Live | souleao.com.br',
      bullets: [
        'Autonomous editorial pipeline on 14 scheduled jobs: discover, write, fact-check and publish; live match pages refresh every minute.',
        'LLM model-tier routing and cost controls; validators block unsupported claims.',
        'Stack: Next.js 16, React 19, Supabase, OpenRouter, Playwright, Cloudflare.',
      ],
    },
    {
      name: 'Linea',
      meta: 'Desktop app for synced lyrics | Closed beta being wound down; open-source rebuild in progress',
      bullets: [
        'Beta (macOS, Windows): Rust/Tauri core, native overlays in Swift/AppKit and Win32/DirectComposition, on-device speech recognition (MLX); about 67,000 lines of Rust.',
        'Open-source rebuild (MIT), adding Linux: github.com/gabrielaguiar96/linea.',
      ],
    },
    {
      name: 'xone',
      meta: 'Linux driver for Xbox controllers | Open source, owned by dlundqvist | Contributor since Nov 2026',
      bullets: [
        '28 merged pull requests in C, tested on real hardware; published version 0.6.0. github.com/dlundqvist/xone',
      ],
    },
  ],
  skills: [
    ['AI and LLMs', 'Claude Code, Codex, Cursor, GitHub Copilot, AI agents, LLM integration, prompt engineering, model routing, OpenAI, Anthropic, Gemini'],
    ['Languages and frameworks', 'TypeScript, JavaScript, React, Next.js, Node.js, Bun, Svelte, Rust, C, Tauri, Swift, SQL'],
    ['Data and backend', 'PostgreSQL, Supabase, Drizzle ORM, REST APIs, Row-Level Security'],
    ['DevOps and quality', 'Cloudflare Workers and Pages, Docker, GitHub Actions, CI/CD, Vitest, Playwright, Git'],
    ['People Operations', 'HRIS (HiBob, Personio), recruitment and ATS, onboarding, performance management, compensation, people analytics'],
    ['Business', 'Process mapping and automation, stakeholder management, product discovery, requirements gathering'],
  ],
  education: [
    ['MBA, People Management', 'Universidade de Fortaleza (UNIFOR)', '2021 – 2022'],
    ['B.Sc. Psychology', 'Universidade de Fortaleza (UNIFOR)', '2014 – 2019'],
  ],
  languages: 'Portuguese (native), English (fluent; former English teacher)',
}
