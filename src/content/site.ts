import type { Localized } from '../i18n'
import type { Metric, Status } from './types'

type TimelineItem = { years: Localized; org: string; role: Localized; note: Localized }

export const site = {
  name: 'Gabriel Aguiar Fernandes',
  shortName: 'Gabriel Aguiar',
  email: 'gabrielaguiar96@gmail.com',
  whatsapp: { number: '5585992118396', display: '+55 85 99211-8396' },
  linkedin: 'https://www.linkedin.com/in/gabriel-aguiar-fernandes',
  github: 'https://github.com/gabrielaguiar96',
  location: { en: 'Fortaleza, Brazil · Remote', pt: 'Fortaleza, Brasil · Remoto' },
  meta: {
    title: {
      en: 'Gabriel Aguiar — AI Builder with a People Ops background',
      pt: 'Gabriel Aguiar — AI Builder vindo de People Ops',
    },
    description: {
      en: 'I build production software with AI: multi-tenant platforms, native apps and autonomous newsrooms. HR and psychology background.',
      pt: 'Construo software em produção com IA: plataformas multi-tenant, apps nativos e redações autônomas. Formação em RH e psicologia.',
    },
  },
  hero: {
    eyebrow: { en: 'AI Builder · People Ops background', pt: 'AI Builder · vindo de People Ops' },
    title: {
      en: 'I build the software people actually use.',
      pt: 'Eu construo o software que as pessoas realmente usam.',
    },
    subtitle: {
      en: 'Psychologist and HR lead turned builder. Since early 2026 I ship production products with AI — platforms with payments, native apps, autonomous newsrooms.',
      pt: 'Psicólogo e líder de RH que virou construtor. Desde o início de 2026 coloco produtos em produção com IA — plataformas com pagamentos, apps nativos, redações autônomas.',
    },
    scroll: { en: 'Scroll to explore', pt: 'Role para explorar' },
    stats: [
      { value: 7, label: { en: 'products shipped in 2026', pt: 'produtos lançados em 2026' } },
      { value: 25, suffix: '+', label: { en: 'integrations wired', pt: 'integrações conectadas' } },
      {
        value: 0,
        label: { en: 'commits', pt: 'commits' },
        display: { en: 'Thousands', pt: 'Milhares' },
      },
    ] satisfies Metric[],
  },
  work: {
    eyebrow: { en: 'Selected work', pt: 'Trabalhos selecionados' },
    title: { en: 'Four products, built end to end.', pt: 'Quatro produtos, de ponta a ponta.' },
  },
  alsoBuilt: {
    eyebrow: { en: 'Also built', pt: 'Também construí' },
    title: { en: 'Smaller launches and experiments', pt: 'Lançamentos menores e experimentos' },
  },
  about: {
    eyebrow: { en: 'About', pt: 'Sobre' },
    title: {
      en: 'From people operations to production code.',
      pt: 'De gestão de pessoas a código em produção.',
    },
    body: {
      en: [
        'I studied psychology and spent seven years in HR, always inside fast-growing companies: first HR hire at a startup that went from 30 to 200+ people, high-volume hiring for Diageo across Latin America, and People Ops for a fully remote media company through hypergrowth and downsizing.',
        'In early 2026 I stopped waiting for tools that fit and started building them. The first was the HR platform I needed at work. Then came a platform for a clinic network, a native desktop app and an AI-run newsroom.',
        'That background is my edge: I start from the people who will use the software, I know how organizations actually run, and I ship things that stay in production.',
      ],
      pt: [
        'Estudei psicologia e passei sete anos em RH, sempre em empresas em crescimento acelerado: primeiro RH de uma startup que foi de 30 para mais de 200 pessoas, recrutamento em alto volume para a Diageo na América Latina e People Ops de uma empresa de mídia 100% remota, no crescimento e na reestruturação.',
        'No início de 2026 parei de esperar por ferramentas que servissem e comecei a construí-las. A primeira foi a plataforma de RH que eu precisava no trabalho. Depois vieram a plataforma de uma rede de clínicas, um app nativo para desktop e uma redação movida a IA.',
        'Essa bagagem é o meu diferencial: começo pelas pessoas que vão usar o software, sei como as organizações funcionam de verdade e entrego coisas que ficam em produção.',
      ],
    },
  },
  timeline: [
    {
      years: { en: '2026 — now', pt: '2026 — hoje' },
      org: 'Independent',
      role: { en: 'AI Builder', pt: 'AI Builder' },
      note: {
        en: 'by-evuli, Linea, Sou Leão · contributing to xone, a Linux driver',
        pt: 'by-evuli, Linea, Sou Leão · contribuo com o xone, um driver Linux',
      },
    },
    {
      years: { en: 'Mar 2025 — Sep 2026', pt: 'mar/2025 — set/2026' },
      org: 'MoveUp Media',
      role: { en: 'People Operations Specialist', pt: 'Especialista de People Operations' },
      note: { en: '50 → 200+ people; built MoveUp People', pt: '50 → 200+ pessoas; construí o MoveUp People' },
    },
    {
      years: { en: '2024 — 2025', pt: '2024 — 2025' },
      org: 'Diageo',
      role: { en: 'Talent Engagement Specialist', pt: 'Especialista de Talent Engagement' },
      note: { en: 'Brazil plant and Latin America hiring', pt: 'Contratações da fábrica no Brasil e na América Latina' },
    },
    {
      years: { en: '2021 — 2024', pt: '2021 — 2024' },
      org: 'Odds Scanner',
      role: { en: 'HR Manager', pt: 'Gerente de RH' },
      note: { en: 'First HR hire; 30 → 200+ people', pt: 'Primeiro RH; 30 → 200+ pessoas' },
    },
    {
      years: { en: '2014 — 2022', pt: '2014 — 2022' },
      org: 'UNIFOR',
      role: { en: 'B.Sc. Psychology · MBA People Management', pt: 'Psicologia · MBA em Gestão de Pessoas' },
      note: { en: 'Plus HR at Oowlish and coordination at CNA', pt: 'Além de RH na Oowlish e coordenação no CNA' },
    },
  ] satisfies TimelineItem[],
  contact: {
    eyebrow: { en: 'Contact', pt: 'Contato' },
    title: { en: "Let's build something.", pt: 'Vamos construir algo.' },
    body: {
      en: 'Open to AI builder, product engineering and People-tech roles — remote, anywhere.',
      pt: 'Aberto a vagas de AI builder, product engineering e People-tech — remoto, de qualquer lugar.',
    },
    emailLabel: { en: 'Email', pt: 'E-mail' },
    whatsappLabel: { en: 'WhatsApp', pt: 'WhatsApp' },
    linkedinLabel: { en: 'LinkedIn', pt: 'LinkedIn' },
    githubLabel: { en: 'GitHub', pt: 'GitHub' },
    cvLabel: { en: 'CV', pt: 'CV' },
    cvValue: { en: 'Download PDF', pt: 'Baixar PDF (EN)' },
  },
  ui: {
    nav: {
      work: { en: 'Work', pt: 'Projetos' },
      about: { en: 'About', pt: 'Sobre' },
      contact: { en: 'Contact', pt: 'Contato' },
    },
    skip: { en: 'Skip to content', pt: 'Pular para o conteúdo' },
    switchLang: { en: 'Ver em português', pt: 'View in English' },
    viewCase: { en: 'View case study', pt: 'Ver case' },
    comingSoon: { en: 'Landing page soon', pt: 'Landing page em breve' },
    visit: { en: 'Visit', pt: 'Visitar' },
    stack: { en: 'Stack', pt: 'Stack' },
    integrations: { en: 'Integrations', pt: 'Integrações' },
    highlights: { en: 'Highlights', pt: 'Destaques' },
    problem: { en: 'The problem', pt: 'O problema' },
    solution: { en: 'The solution', pt: 'A solução' },
    architecture: { en: 'Architecture', pt: 'Arquitetura' },
    gallery: { en: 'Inside the product', pt: 'Por dentro do produto' },
    back: { en: 'Back to all work', pt: 'Voltar para os projetos' },
    next: { en: 'Next project', pt: 'Próximo projeto' },
    role: { en: 'Role', pt: 'Papel' },
    period: { en: 'Period', pt: 'Período' },
    status: {
      live: { en: 'Live', pt: 'No ar' },
      internal: { en: 'In internal use', pt: 'Em uso interno' },
      beta: { en: 'Private beta', pt: 'Beta privado' },
      open: { en: 'Open-source rebuild underway', pt: 'Reconstrução open source em andamento' },
      prototype: { en: 'Prototype', pt: 'Protótipo' },
    } satisfies Record<Status, Localized>,
    notFound: {
      title: { en: 'Page not found', pt: 'Página não encontrada' },
      body: { en: 'This page does not exist.', pt: 'Esta página não existe.' },
    },
    footer: { en: 'Built with Astro, Three.js and GSAP.', pt: 'Feito com Astro, Three.js e GSAP.' },
  },
}
