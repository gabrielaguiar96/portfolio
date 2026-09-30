import type { SecondaryProject } from '../types'

export const secondaryProjects: SecondaryProject[] = [
  {
    slug: 'moveup-league',
    name: 'MoveUp League',
    status: 'internal',
    pitch: {
      en: 'Company engagement run like a sports league — seasons, team drafts, weekly leaderboards and a Slack bot.',
      pt: 'Engajamento da empresa no formato de liga esportiva — temporadas, draft de times, ranking semanal e bot no Slack.',
    },
    stack: ['Bun', 'Elysia', 'Drizzle', 'Slack', 'Anthropic'],
    accent: '#ffb020',
  },
  {
    slug: 'moveup-arcade',
    name: 'MoveUp Arcade',
    status: 'internal',
    pitch: {
      en: 'Sports mini-games embedded in news sites to turn attention into measurable ad inventory.',
      pt: 'Minigames de esporte embutidos em sites de notícia para transformar atenção em inventário de anúncio mensurável.',
    },
    stack: ['Svelte 5', 'Vite', 'WordPress', 'Playwright'],
    accent: '#22c55e',
  },
  {
    slug: 'radarvaga',
    name: 'RadarVaga',
    status: 'prototype',
    pitch: {
      en: 'A Glassdoor for hiring processes: candidates rate how companies treat applicants.',
      pt: 'Um Glassdoor de processos seletivos: candidatos avaliam como as empresas tratam quem se candidata.',
    },
    stack: ['Astro', 'Hono', 'Cloudflare D1', 'Workers'],
    accent: '#14b8a6',
  },
  {
    slug: 'grid-blast',
    name: 'grid-blast',
    status: 'prototype',
    pitch: {
      en: 'A Bomberman-inspired arena battle royale.',
      pt: 'Um battle royale de arena inspirado em Bomberman.',
    },
    stack: ['Godot 4', 'GDScript'],
    accent: '#f97316',
  },
  {
    slug: 'cookie-alerta',
    name: 'Cookie Alerta',
    status: 'prototype',
    pitch: {
      en: 'AI-made brand and landing page for a cookie shop in Fortaleza.',
      pt: 'Marca e landing page feitas com IA para uma loja de cookies em Fortaleza.',
    },
    stack: ['HTML', 'CSS', 'AI imagery'],
    accent: '#e879f9',
  },
]
