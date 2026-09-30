import type { Project } from '../types'

const anon = { en: ' (anonymized data)', pt: ' (dados anonimizados)' }
const alt = (en: string, pt: string) => ({ en: en + anon.en, pt: pt + anon.pt })

export const moveupPeople: Project = {
  slug: 'moveup-people',
  name: 'MoveUp People',
  logo: '/brand/moveup/logo-temp.svg',
  logoOnDark: '/brand/moveup/logo-on-dark.svg',
  status: 'internal',
  period: { en: 'Mar 2025 — Sep 2026', pt: 'mar/2025 — set/2026' },
  role: { en: 'People Ops who built the platform', pt: 'People Ops que construiu a plataforma' },
  pitch: {
    en: 'A full People platform — from hiring to offboarding — built by the HR person who used it every day.',
    pt: 'Uma plataforma de People completa — da contratação ao desligamento — construída por quem é de RH e usava todo dia.',
  },
  summary: {
    en: 'MoveUp Media’s internal HR platform: recruiting, onboarding with buddies, performance cycles, compensation bands, workforce planning, time off, learning, org chart and employee self-service — used daily by a fully remote, international company.',
    pt: 'A plataforma interna de RH da MoveUp Media: recrutamento, onboarding com buddies, ciclos de performance, faixas salariais, planejamento de headcount, férias, treinamentos, organograma e autoatendimento — usada todo dia por uma empresa internacional e 100% remota.',
  },
  problem: {
    en: 'A company growing from 50 to 200+ people was stitching HR together across paid tools that did not talk to each other, and the People team was the bottleneck.',
    pt: 'Uma empresa crescendo de 50 para mais de 200 pessoas remendava o RH em ferramentas pagas que não conversavam entre si, e o time de People virava gargalo.',
  },
  solution: {
    en: 'I built the platform I needed as the People Ops owner: one system for the whole employee lifecycle, integrated with Slack and the tools people already used.',
    pt: 'Construí a plataforma que eu precisava como responsável por People Ops: um sistema para todo o ciclo do colaborador, integrado ao Slack e às ferramentas que as pessoas já usavam.',
  },
  highlights: {
    en: [
      'Full applicant tracking with AI candidate scoring, scorecards, assessments and referrals.',
      'Onboarding with buddies, performance cycles, compensation bands, workforce planning and time off.',
      'Slack alerts and DMs, Google, DocuSign and LinkedIn integrations.',
      'Safety rails: isolated test environment, gated production migrations, secret scanning and SQL linting.',
    ],
    pt: [
      'ATS completo com score de candidatos por IA, scorecards, testes e indicações.',
      'Onboarding com buddies, ciclos de performance, faixas salariais, planejamento de headcount e férias.',
      'Alertas e DMs no Slack, integrações com Google, DocuSign e LinkedIn.',
      'Trilhos de segurança: ambiente de teste isolado, migrations de produção com aprovação, varredura de segredos e lint de SQL.',
    ],
  },
  metrics: [
    { value: 105, label: { en: 'pages', pt: 'páginas' } },
    { value: 644, label: { en: 'API routes', pt: 'rotas de API' } },
    { value: 324, label: { en: 'migrations', pt: 'migrations' } },
    { value: 12, suffix: '+', label: { en: 'HR modules', pt: 'módulos de RH' } },
  ],
  stack: ['Next.js', 'React', 'TypeScript', 'Chakra UI', 'Supabase', 'Vitest', 'Playwright', 'Docker', 'GitHub Actions'],
  integrations: ['Slack', 'Google', 'DocuSign', 'LinkedIn', 'Gemini', 'OpenAI', 'Resend'],
  palette: { bg: '#1a0612', accent: '#c81e6a', accent2: '#ff6fa8' },
  shape: 'orgchart',
  cta: null,
  screens: [
    { src: 'moveup-people/dark-home', alt: alt('People dashboard with probation, time off and hiring panels', 'Painel de People com períodos de experiência, férias e contratações') },
    { src: 'moveup-people/dark-onboarding-board', alt: alt('Onboarding board: every new hire by stage, with tasks and buddies', 'Quadro de onboarding: cada nova contratação por etapa, com tarefas e buddies') },
    { src: 'moveup-people/dark-profile', alt: alt('Employee profile with milestones and flags that need attention', 'Perfil de colaborador com marcos e alertas que pedem atenção') },
    { src: 'moveup-people/dark-people', alt: alt('Employee directory with filters and saved views', 'Diretório de colaboradores com filtros e visões salvas') },
  ],

  arch: {
    nodes: [
      { id: 'web', label: 'Next.js app', x: 110, y: 205 },
      { id: 'db', label: 'Supabase + RLS', x: 380, y: 90 },
      { id: 'cron', label: 'Scheduled jobs', x: 380, y: 330 },
      { id: 'ai', label: 'AI scoring', x: 380, y: 205 },
      { id: 'slack', label: 'Slack', x: 640, y: 90 },
      { id: 'docs', label: 'DocuSign', x: 650, y: 205 },
      { id: 'google', label: 'Google', x: 640, y: 330 },
    ],
    edges: [['web', 'db'], ['web', 'ai'], ['cron', 'web'], ['web', 'slack'], ['web', 'docs'], ['web', 'google']],
  },
}
