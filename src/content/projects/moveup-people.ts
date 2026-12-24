import type { MoveupDemo, Project } from '../types'

export const moveupPeople: Project<MoveupDemo> = {
  slug: 'moveup-people',
  name: 'MoveUp People',
  color: '#b30f58',
  tint: '#ffc4de',
  columns: [5, 7, 4, 4, 4],
  links: [],
  status: {
    en: 'Internal system',
    pt: 'Sistema interno',
  },
  home: {
    en: {
      audience: 'HR',
      who: ['people who', 'do HR.'],
      line: 'Runs HR, from hiring to offboarding.',
      title: ['All of HR in', 'one system.'],
      beforeLabel: 'Before',
      before: 'A company going from 50 to 200+ people, with HR stitched together from paid tools that didn’t talk.',
      builtLabel: 'What I built',
      built: 'From hiring to offboarding, with time off and performance in between. I worked in HR and used it every day.',
      numbers: [
        ['12+', 'HR modules'],
        ['105', 'pages'],
        ['644', 'API routes'],
      ],
      note: 'Anonymized data.',
    },
    pt: {
      audience: 'RH',
      who: ['quem cuida', 'do RH.'],
      line: 'Gestão de RH, da contratação à saída.',
      title: ['O RH todo no', 'mesmo sistema.'],
      beforeLabel: 'Antes',
      before: 'Uma empresa indo de 50 para mais de 200 pessoas, com o RH remendado em ferramentas pagas que não conversavam.',
      builtLabel: 'O que construí',
      built: 'Da contratação ao desligamento, passando por férias e desempenho. Eu era do RH e usei todo dia.',
      numbers: [
        ['12+', 'módulos de RH'],
        ['105', 'páginas'],
        ['644', 'rotas de API'],
      ],
      note: 'Dados anonimizados.',
    },
  },
  page: {
    en: {
      title: ['All of HR in', 'one system.'],
      intro: 'Hiring, onboarding, performance, time off and offboarding in one place. I worked in the company’s HR team and used the platform every day.',
      links: [],
      access: 'No public access.',
      shotAlt: 'MoveUp People home dashboard',
      facts: [
        ['My role', 'People Ops, and the one who built it'],
        ['Type', 'MoveUp Media’s internal system'],
        ['Period', 'March 2025 to September 2026'],
      ],
      beforeTitle: 'Before',
      before:
        'A company going from 50 to 200+ people, with HR stitched together from paid tools that didn’t talk. Everything went through the People team, which became the bottleneck.',
      nowTitle: 'What I built',
      now: 'One system for the whole employee journey, from job opening to last day.',
      numbers: [
        ['12+', 'HR modules'],
        ['105', 'pages'],
        ['644', 'API routes'],
      ],
      stepsTitle: 'From job opening to last day',
      steps: [
        {
          title: 'No opening gets forgotten',
          text: 'The platform counts the days without a stage change and chases the scorecards that fell behind.',
          alt: 'Stalled roles and pending scorecards',
        },
        {
          title: 'New hires don’t get lost',
          text: 'Each hire has tasks, a manager and a buddy. If one of those is missing, the name moves up to this list.',
          alt: 'Onboardings that need attention',
        },
        {
          title: 'Probation has a date',
          text: 'The end of the period shows up early, counted in days.',
          alt: 'Probation periods ending',
        },
        {
          title: 'Time off is easy to see',
          text: 'You can tell who will be away before scheduling something important.',
          alt: 'Time off in the next 30 days',
        },
        {
          title: 'Goodbyes are planned too',
          text: 'The month’s departures sit on the same screen as the arrivals.',
          alt: 'People leaving in the next 30 days',
        },
      ],
      note: 'Screens use anonymized data.',
      demo: {
        title: ['Asking is faster', 'than searching.'],
        text: 'The home screen is a conversation. Someone in HR asks about candidates, openings, time off or goals and gets the list, without opening five reports.',
        prompt: 'What do you want to know?',
        options: ['Stalled roles', 'Probation', 'Arrivals', 'Departures'],
        note: 'Example built from the anonymized data on screen.',
        questions: ['Which roles are stalled?', 'Whose probation is ending?', 'Who starts in the next 30 days?', 'Who leaves in the next 30 days?'],
        answers: [
          '4 roles haven’t changed stage in weeks.',
          '3 periods end in less than two weeks.',
          '3 people start in the next 30 days.',
          '5 people leave in the next 30 days.',
        ],
      },
      moreTitle: 'What else is under the hood',
      more: [
        {
          title: 'AI in hiring',
          text: 'Each candidate gets a fit score, next to scorecards, assessments and referrals.',
        },
        {
          title: 'Where people already were',
          text: 'Slack alerts and messages, with Google, DocuSign and LinkedIn integrations.',
        },
        {
          title: 'Changes with brakes',
          text: 'Isolated test environment, approval before touching the production database and secret scanning in the code.',
        },
        {
          title: 'Tools',
          text: 'Next.js, React, TypeScript, Chakra UI, Supabase, Vitest, Playwright, Docker and GitHub Actions.',
        },
      ],
    },
    pt: {
      title: ['O RH todo no', 'mesmo sistema.'],
      intro: 'Contratação, onboarding, desempenho, férias e desligamento em um lugar só. Eu era do RH da empresa e usei a plataforma todo dia.',
      links: [],
      access: 'Sem acesso público.',
      shotAlt: 'Painel inicial do MoveUp People',
      facts: [
        ['Meu papel', 'People Ops e quem construiu'],
        ['Tipo', 'Sistema da MoveUp Media'],
        ['Período', 'Março de 2025 a setembro de 2026'],
      ],
      beforeTitle: 'Antes',
      before:
        'Uma empresa indo de 50 para mais de 200 pessoas, com o RH remendado em ferramentas pagas que não conversavam. Tudo passava pelo time de People, que virava gargalo.',
      nowTitle: 'O que construí',
      now: 'Um sistema para a pessoa inteira, da vaga à saída.',
      numbers: [
        ['12+', 'módulos de RH'],
        ['105', 'páginas'],
        ['644', 'rotas de API'],
      ],
      stepsTitle: 'Da vaga aberta ao último dia',
      steps: [
        {
          title: 'A vaga não fica esquecida',
          text: 'A plataforma conta os dias sem mudança de etapa e cobra a avaliação que ficou para trás.',
          alt: 'Vagas paradas e avaliações pendentes',
        },
        {
          title: 'Quem chega não fica perdido',
          text: 'Cada contratação tem tarefas, gestor e um buddy. Se falta alguma dessas coisas, o nome sobe para esta lista.',
          alt: 'Onboardings que precisam de atenção',
        },
        {
          title: 'A experiência tem data',
          text: 'O fim do período aparece com antecedência, em dias.',
          alt: 'Fim do período de experiência',
        },
        {
          title: 'As férias ficam à vista',
          text: 'Dá para ver quem estará fora antes de marcar algo importante.',
          alt: 'Férias dos próximos 30 dias',
        },
        {
          title: 'A saída também é cuidada',
          text: 'Os desligamentos do mês ficam na mesma tela das chegadas.',
          alt: 'Saídas dos próximos 30 dias',
        },
      ],
      note: 'Telas em inglês, com dados anonimizados.',
      demo: {
        title: ['Perguntar é mais rápido', 'que procurar.'],
        text: 'A tela inicial é uma conversa. A pessoa do RH pergunta sobre candidatos, vagas, férias ou metas e recebe a lista pronta, sem abrir cinco relatórios.',
        prompt: 'O que você quer saber?',
        options: ['Vagas paradas', 'Experiência', 'Chegadas', 'Saídas'],
        note: 'Exemplo montado com os dados anonimizados das telas.',
        questions: ['Quais vagas estão paradas?', 'Quem está terminando a experiência?', 'Quem começa nos próximos 30 dias?', 'Quem sai nos próximos 30 dias?'],
        answers: [
          '4 vagas não mudam de etapa há semanas.',
          '3 períodos terminam em menos de duas semanas.',
          '3 pessoas começam nos próximos 30 dias.',
          '5 pessoas saem nos próximos 30 dias.',
        ],
      },
      moreTitle: 'O que mais tem por baixo',
      more: [
        {
          title: 'IA na seleção',
          text: 'Cada candidato recebe uma nota de aderência, ao lado das avaliações, dos testes e das indicações.',
        },
        {
          title: 'Onde as pessoas já estavam',
          text: 'Alertas e mensagens no Slack, com integrações para Google, DocuSign e LinkedIn.',
        },
        {
          title: 'Mudança com freio',
          text: 'Ambiente de teste isolado, aprovação para mexer no banco de produção e varredura de segredos no código.',
        },
        {
          title: 'Ferramentas',
          text: 'Next.js, React, TypeScript, Chakra UI, Supabase, Vitest, Playwright, Docker e GitHub Actions.',
        },
      ],
    },
  },
}
