import type { Localized } from '../i18n'
import type { About } from './types'

export const about: Localized<About> = {
  en: {
    title: ['I started with the system', 'my HR team was missing.'],
    paragraphs: [
      'I studied psychology and was the first HR hire at a startup that grew from 30 to over 200 people. Then I hired for Diageo and ran People Operations at a fully remote company.',
      'In 2026 I stopped waiting for a tool that fit and started building. I know how a company works from the inside, and I start with the people who will use it.',
    ],
    cv: 'Download CV',
    careerTitle: 'Career',
    photoAlt: 'Photo of Gabriel Aguiar',
    career: [
      {
        role: 'Psychology',
        where: 'UNIFOR, 2014 to 2019',
        note: 'MBA in People Management, 2021 to 2022',
      },
      {
        role: 'English teacher',
        where: '2015 to 2019',
        note: 'Later, pedagogical coordinator at CNA',
      },
      {
        role: 'HR Assistant',
        where: 'Oowlish, 2020 to 2021',
        note: 'Hiring paperwork, offboarding and benefits',
      },
      {
        role: 'HR Manager',
        where: 'Odds Scanner, 2021 to 2024',
        note: 'Built HR from scratch',
      },
      {
        role: 'Recruiting',
        where: 'Diageo, 2024 to 2025',
        note: 'Hundreds of hires for the Brazil plant',
      },
      {
        role: 'People Operations',
        where: 'MoveUp Media, 2025 to 2026',
        note: 'Where I built MoveUp People',
      },
      {
        role: 'Independent products',
        where: '2026 to now',
        note: 'By Evuli, Sou Leão, Linea and xone',
      },
    ],
    alsoTitle: 'Also built',
    game: {
      name: 'GridBlast',
      status: 'In progress',
      text: 'A browser bomb game with four characters, a story mode and matches against bots.',
      menuAlt: 'GridBlast title screen',
      matchAlt: 'GridBlast match',
    },
    also: [
      {
        name: 'MoveUp League',
        status: 'Built at MoveUp',
        text: 'Company engagement run like a league, with teams, weekly rankings and a Slack bot.',
      },
      {
        name: 'MoveUp Arcade',
        status: 'Built at MoveUp',
        text: 'Sports mini-games inside news sites.',
      },
      {
        name: 'RadarVaga',
        status: 'Prototype',
        text: 'Candidates rate how companies run their hiring.',
      },
      {
        name: 'Cookie Alerta',
        status: 'Prototype',
        text: 'Brand and page for a cookie shop in Fortaleza.',
      },
    ],
  },
  pt: {
    title: ['Comecei pelo sistema', 'que faltava no meu RH.'],
    paragraphs: [
      'Estudei psicologia e fui o primeiro RH de uma startup que passou de 30 para mais de 200 pessoas. Depois contratei para a Diageo e cuidei do RH de uma empresa 100% remota.',
      'Em 2026 parei de esperar uma ferramenta que servisse e comecei a construir. Sei como uma empresa funciona por dentro, e começo por quem vai usar.',
    ],
    cv: 'Baixar CV',
    careerTitle: 'Trajetória',
    photoAlt: 'Foto de Gabriel Aguiar',
    career: [
      {
        role: 'Psicologia',
        where: 'UNIFOR, 2014 a 2019',
        note: 'MBA em Gestão de Pessoas, 2021 a 2022',
      },
      {
        role: 'Professor de inglês',
        where: '2015 a 2019',
        note: 'No fim, coordenador pedagógico no CNA',
      },
      {
        role: 'Assistente de RH',
        where: 'Oowlish, 2020 a 2021',
        note: 'Admissões, desligamentos e benefícios',
      },
      {
        role: 'Gerente de RH',
        where: 'Odds Scanner, 2021 a 2024',
        note: 'Montei o RH do zero',
      },
      {
        role: 'Recrutamento',
        where: 'Diageo, 2024 a 2025',
        note: 'Centenas de contratações para a fábrica no Brasil',
      },
      {
        role: 'People Operations',
        where: 'MoveUp Media, 2025 a 2026',
        note: 'Onde construí o MoveUp People',
      },
      {
        role: 'Produtos por conta própria',
        where: '2026 até hoje',
        note: 'By Evuli, Sou Leão, Linea e xone',
      },
    ],
    alsoTitle: 'Também fiz',
    game: {
      name: 'GridBlast',
      status: 'Em construção',
      text: 'Um jogo de bombas para o navegador, com quatro personagens, modo história e partidas contra bots.',
      menuAlt: 'Tela inicial do GridBlast',
      matchAlt: 'Partida do GridBlast',
    },
    also: [
      {
        name: 'MoveUp League',
        status: 'Feito na MoveUp',
        text: 'O engajamento da empresa em formato de liga, com times, ranking semanal e bot no Slack.',
      },
      {
        name: 'MoveUp Arcade',
        status: 'Feito na MoveUp',
        text: 'Minigames de esporte dentro de sites de notícia.',
      },
      {
        name: 'RadarVaga',
        status: 'Protótipo',
        text: 'Candidatos avaliam os processos seletivos das empresas.',
      },
      {
        name: 'Cookie Alerta',
        status: 'Protótipo',
        text: 'Marca e página para uma loja de cookies em Fortaleza.',
      },
    ],
  },
}
