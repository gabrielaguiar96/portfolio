import type { Project } from '../types'

export const souLeao: Project = {
  slug: 'sou-leao',
  name: 'Sou Leão',
  logo: '/brand/sou-leao/sou-leao-wordmark.svg',
  logoOnDark: '/brand/sou-leao/sou-leao-wordmark-on-dark.svg',
  status: 'live',
  period: { en: '2026 — now', pt: '2026 — hoje' },
  role: { en: 'Founder & builder', pt: 'Fundador e construtor' },
  pitch: {
    en: 'An AI-run newsroom for Fortaleza Esporte Clube fans — news, live matches and stats.',
    pt: 'Uma redação movida a IA para a torcida do Fortaleza — notícias, jogos ao vivo e estatísticas.',
  },
  summary: {
    en: 'Sou Leão finds the news, writes it, checks the facts and publishes — around the clock. On match days it follows the game minute by minute, and between matches it keeps guides, fixtures, tables and stats up to date.',
    pt: 'O Sou Leão encontra a notícia, escreve, checa os fatos e publica — o dia inteiro. Em dia de jogo acompanha a partida minuto a minuto, e entre os jogos mantém guias, calendário, tabela e estatísticas atualizados.',
  },
  problem: {
    en: 'Club news sites are either slow, clickbait or buried in ads. A one-person newsroom cannot keep up with a club that plays twice a week.',
    pt: 'Sites de notícia de clube ou são lentos, ou caça-cliques, ou soterrados de anúncio. Uma redação de uma pessoa só não acompanha um clube que joga duas vezes por semana.',
  },
  solution: {
    en: 'An autonomous editorial pipeline on scheduled jobs, with validators that block claims the data cannot back — so speed never costs accuracy.',
    pt: 'Um pipeline editorial autônomo rodando em jobs agendados, com validadores que barram afirmações que os dados não sustentam — velocidade sem abrir mão da precisão.',
  },
  highlights: {
    en: [
      'Autonomous editorial loop: discover → write → fact-check → publish.',
      'Validators that stop false claims about fixtures and line-ups before they go live.',
      'Live match articles refreshed every minute from multiple data sources.',
      'News-site SEO: news sitemap, RSS and topic hubs.',
    ],
    pt: [
      'Loop editorial autônomo: descobre → escreve → checa fatos → publica.',
      'Validadores que barram afirmações falsas sobre jogos e escalações antes de irem ao ar.',
      'Matérias de jogo ao vivo atualizadas a cada minuto a partir de várias fontes de dados.',
      'SEO de portal de notícias: news sitemap, RSS e hubs de tema.',
    ],
  },
  metrics: [
    { value: 14, label: { en: 'scheduled jobs', pt: 'jobs agendados' } },
    { value: 1, suffix: ' min', label: { en: 'live match refresh', pt: 'atualização ao vivo' } },
    { value: 24, label: { en: 'page types', pt: 'tipos de página' } },
    { value: 22, label: { en: 'API routes', pt: 'rotas de API' } },
  ],
  stack: ['Next.js 16', 'React 19', 'Chakra UI', 'ECharts', 'Supabase', 'OpenRouter', 'Playwright', 'Cloudflare'],
  integrations: ['ESPN', 'Sofascore', '365Scores', 'OpenRouter', 'Mistral'],
  palette: { bg: '#071d49', accent: '#d71920', accent2: '#f7d36b' },
  shape: 'pitch',
  cta: { label: { en: 'Visit souleao.com.br', pt: 'Visitar souleao.com.br' }, url: 'https://www.souleao.com.br' },
  screens: [
    { src: 'sou-leao/home', alt: { en: 'Sou Leão home page with latest news', pt: 'Home do Sou Leão com as últimas notícias' } },
    { src: 'sou-leao/article', alt: { en: 'A Sou Leão article page', pt: 'Uma página de matéria do Sou Leão' } },
  ],
  arch: {
    nodes: [
      { id: 'cron', label: 'Scheduled jobs', x: 90, y: 110 },
      { id: 'data', label: 'Live data', x: 90, y: 310 },
      { id: 'find', label: 'Discover', x: 290, y: 110 },
      { id: 'write', label: 'Write (LLM)', x: 470, y: 110 },
      { id: 'check', label: 'Fact-check', x: 650, y: 110 },
      { id: 'db', label: 'Supabase', x: 650, y: 310 },
      { id: 'site', label: 'Next.js site', x: 380, y: 310 },
    ],
    edges: [['cron', 'find'], ['find', 'write'], ['write', 'check'], ['check', 'db'], ['data', 'site'], ['db', 'site']],
  },
}
