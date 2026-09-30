import type { Project } from '../types'

export const evuli: Project = {
  slug: 'evuli',
  name: 'by-evuli',
  logo: '/brand/evuli/evuli-logo.png',
  logoOnDark: '/brand/evuli/evuli-logo-dark.png',
  status: 'live',
  period: { en: '2026 — now', pt: '2026 — hoje' },
  role: { en: 'Solo builder · client project', pt: 'Construção solo · projeto de cliente' },
  pitch: {
    en: 'The operating system for a network of licensed healthcare clinics.',
    pt: 'O sistema operacional de uma rede de clínicas licenciadas.',
  },
  summary: {
    en: 'One platform runs the whole network: onboarding new licensees, hiring with a public job board, CRM and sales funnel, WhatsApp and Instagram, finance, and results coaching — with an admin side for the franchisor and an isolated space for each clinic.',
    pt: 'Uma plataforma roda a rede inteira: implantação de novos licenciados, recrutamento com vagas públicas, CRM e funil de vendas, WhatsApp e Instagram, financeiro e acompanhamento de resultados — com um lado de gestão para a franqueadora e um espaço isolado para cada clínica.',
  },
  problem: {
    en: 'The network ran on spreadsheets, Power BI exports and a dozen disconnected tools. Every new clinic meant weeks of manual onboarding, and nobody had one trustworthy view of the numbers.',
    pt: 'A rede rodava em planilhas, exports de Power BI e uma dúzia de ferramentas desconectadas. Cada nova clínica exigia semanas de implantação manual, e ninguém tinha uma visão confiável dos números.',
  },
  solution: {
    en: 'A multi-tenant platform where every clinic sees only its own data — enforced by the database, not by the UI — with payments, messaging and reporting built in, deployed with zero downtime.',
    pt: 'Uma plataforma multi-tenant em que cada clínica só enxerga os próprios dados — garantido pelo banco, não pela interface — com pagamentos, mensagens e relatórios integrados e deploy sem downtime.',
  },
  highlights: {
    en: [
      'Tenant isolation enforced in PostgreSQL: every request runs under an unprivileged role with SET ROLE and fails closed.',
      'Finance built in: Asaas billing, Pix and boleto, NFS-e invoices and Conta Azul sync.',
      'WhatsApp, Instagram, CRM and recruitment with a public job board in a single product.',
      'Blue/green deploys with zero downtime and encrypted backups on Cloudflare R2, with restore drills.',
    ],
    pt: [
      'Isolamento entre clínicas garantido no PostgreSQL: cada requisição roda com um papel sem privilégios via SET ROLE e falha fechado.',
      'Financeiro integrado: cobrança via Asaas, Pix e boleto, NFS-e e sincronização com o Conta Azul.',
      'WhatsApp, Instagram, CRM e recrutamento com vagas públicas em um único produto.',
      'Deploy blue/green sem downtime e backups criptografados no Cloudflare R2, com testes de restauração.',
    ],
  },
  metrics: [
    { value: 370, suffix: '+', label: { en: 'database migrations', pt: 'migrations de banco' } },
    { value: 316, label: { en: 'web routes', pt: 'rotas web' } },
    { value: 8, label: { en: 'server domains', pt: 'domínios de servidor' } },
    { value: 15, label: { en: 'units incl. HQ', pt: 'unidades c/ matriz' } },
  ],
  stack: ['Bun', 'Elysia', 'React 19', 'TanStack', 'PostgreSQL 17', 'Drizzle', 'Effect', 'Supabase', 'Ant Design', 'Tailwind', 'Docker', 'Caddy'],
  integrations: ['Asaas', 'Pix', 'WhatsApp', 'Instagram', 'Conta Azul', 'NFS-e', 'OpenAI', 'Anthropic'],
  palette: { bg: '#06112b', accent: '#155ce4', accent2: '#5aa2ff' },
  shape: 'network',
  cta: { label: { en: 'Visit byevuli.com.br', pt: 'Visitar byevuli.com.br' }, url: 'https://byevuli.com.br' },
  screens: [
    {
      src: 'evuli/lp-crm',
      bare: true,
      alt: {
        en: 'by-evuli CRM: WhatsApp conversation with an AI-suggested reply, deal analysis and next step (from the public landing page)',
        pt: 'CRM do by-evuli: conversa no WhatsApp com resposta sugerida pela IA, análise da negociação e próximo passo (da landing page pública)',
      },
    },
  ],
  arch: {
    nodes: [
      { id: 'web', label: 'React app', x: 90, y: 110 },
      { id: 'edge', label: 'Caddy blue/green', x: 90, y: 300 },
      { id: 'api', label: 'Elysia API', x: 330, y: 205 },
      { id: 'db', label: 'Postgres + RLS', x: 560, y: 90 },
      { id: 'pay', label: 'Asaas · Pix', x: 610, y: 205 },
      { id: 'msg', label: 'WhatsApp · Instagram', x: 560, y: 320 },
      { id: 'ai', label: 'LLMs', x: 330, y: 50 },
      { id: 'r2', label: 'R2 backups', x: 330, y: 370 },
    ],
    edges: [['web', 'api'], ['edge', 'api'], ['api', 'db'], ['api', 'pay'], ['api', 'msg'], ['api', 'ai'], ['db', 'r2']],
  },
}
