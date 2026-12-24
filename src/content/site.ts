import type { Localized } from '../i18n'
import type { Lines } from './types'

const headline: Localized<Lines> = { en: ['I build', 'software for'], pt: ['Eu construo', 'software para'] }

export const site = {
  shortName: 'Gabriel Aguiar',
  email: 'gabrielaguiar96@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gabriel-aguiar-fernandes',
  github: 'https://github.com/gabrielaguiar96',
  cv: '/cv/Gabriel-Aguiar-Fernandes-CV.pdf',
  meta: {
    title: {
      en: 'Gabriel Aguiar — AI Builder with a People Ops background',
      pt: 'Gabriel Aguiar — AI Builder vindo de People Ops',
    },
    description: {
      en: 'A psychologist who spent seven years in HR and now builds whole products with AI: By Evuli, MoveUp People, Sou Leão, Linea and xone.',
      pt: 'Psicólogo que passou sete anos em RH e hoje faz produtos inteiros com IA: By Evuli, MoveUp People, Sou Leão, Linea e xone.',
    },
  },
  opening: {
    headline,
    text: {
      en: 'I’m a psychologist who spent seven years in HR. Now I build the whole product, with AI: research, design, code, launch and support.',
      pt: 'Sou psicólogo e passei sete anos em RH. Hoje faço o produto inteiro, com IA: pesquisa, design, código, publicação e suporte.',
    },
  },
  ui: {
    nav: {
      work: { en: 'Work', pt: 'Projetos' },
      about: { en: 'About', pt: 'Sobre' },
      contact: { en: 'Contact', pt: 'Contato' },
    },
    skip: { en: 'Skip to content', pt: 'Pular para o conteúdo' },
    switchLang: { en: 'Ver em português', pt: 'View in English' },
    cv: { en: 'Download CV', pt: 'Baixar CV' },
    talk: { en: 'Get in touch', pt: 'Falar comigo' },
    seeProject: { en: 'See the project', pt: 'Ver o projeto' },
    screenOf: { en: 'Screen from', pt: 'Tela do' },
    pause: { en: 'Pause rotation', pt: 'Pausar a troca' },
    play: { en: 'Resume rotation', pt: 'Continuar a troca' },
    playVideo: { en: 'Play the video', pt: 'Tocar o vídeo' },
    jump: { en: 'Jump to project', pt: 'Ir para o projeto' },
    back: { en: 'All projects', pt: 'Todos os projetos' },
    next: { en: 'Next project', pt: 'Próximo projeto' },
    closing: { en: 'Want to talk about a product?', pt: 'Quer conversar sobre um produto?' },
    notFound: {
      title: { en: 'Page not found', pt: 'Página não encontrada' },
      body: { en: 'This page does not exist.', pt: 'Esta página não existe.' },
      back: { en: 'Back to the home page', pt: 'Voltar para o início' },
    },
  },
}
