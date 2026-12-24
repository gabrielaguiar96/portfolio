import type { EvuliDemo, Project } from '../types'

export const evuli: Project<EvuliDemo> = {
  slug: 'evuli',
  name: 'By Evuli',
  color: '#0f46d6',
  tint: '#c5dcff',
  columns: [5, 7, 6, 6, 12],
  links: [
    {
      url: 'https://byevuli.com.br',
    },
  ],
  status: {
    en: 'Live',
    pt: 'No ar',
  },
  home: {
    en: {
      audience: 'Clinics',
      who: ['people who', 'run clinics.'],
      line: 'Runs the clinic, from schedule to finance.',
      title: ['One platform for', 'the whole network.'],
      beforeLabel: 'Before',
      before: 'The network ran on spreadsheets, Power BI exports and a dozen disconnected tools.',
      builtLabel: 'What I built',
      built: 'From scheduling to finance. The database makes sure each clinic only sees its own data.',
      numbers: [
        ['15', 'units including HQ'],
        ['316', 'web routes'],
        ['370+', 'database migrations'],
      ],
      note: 'Screens use made-up data.',
    },
    pt: {
      audience: 'Clínicas',
      who: ['quem toca', 'uma clínica.'],
      line: 'Gestão da clínica, da agenda ao financeiro.',
      title: ['Uma plataforma para', 'a rede inteira.'],
      beforeLabel: 'Antes',
      before: 'A rede rodava em planilhas, exports de Power BI e uma dúzia de ferramentas soltas.',
      builtLabel: 'O que construí',
      built: 'Da agenda ao financeiro. O banco de dados garante que cada clínica só veja o que é dela.',
      numbers: [
        ['15', 'unidades com a matriz'],
        ['316', 'rotas web'],
        ['370+', 'mudanças no banco'],
      ],
      note: 'As telas usam dados fictícios.',
    },
  },
  page: {
    en: {
      title: ['One platform for', 'the whole network.'],
      intro: 'New unit onboarding, job openings, conversations, scheduling, patient records and finance in one place, with a separate space for each clinic.',
      links: ['Visit byevuli.com.br'],
      shotAlt: 'By Evuli results dashboard',
      facts: [
        ['My role', 'Everything, from research to support'],
        ['Type', 'Client project'],
        ['Period', '2026 to now'],
      ],
      beforeTitle: 'Before',
      before:
        'Spreadsheets, Power BI exports and a dozen disconnected tools. Opening a clinic took weeks of manual setup, and there was no number everyone could trust.',
      nowTitle: 'Now',
      now: 'A single system, from onboarding to finance.',
      numbers: [
        ['15', 'units including HQ'],
        ['316', 'web routes'],
        ['370+', 'database migrations'],
      ],
      stepsTitle: 'From the first message to the monthly target',
      steps: [
        {
          title: 'A message comes in',
          text: 'WhatsApp and Instagram land in the same inbox. Next to the chat are the deal, the reminder and what to answer now.',
          alt: 'Conversation with a patient and the contact panel',
        },
        {
          title: 'It becomes a deal',
          text: 'Every contact has a stage, a value and an owner. If one sits still, the card shows for how many days.',
          alt: 'Deal pipeline board',
        },
        {
          title: 'It gets a time slot',
          text: 'Doctors and nurses side by side, with who has arrived and what is still open. On the phone too.',
          alt: 'Schedule for the day',
        },
        {
          title: 'Treatment starts',
          text: 'Sessions, exams and progress notes live in the patient’s record, not in another system.',
          alt: 'A patient record',
        },
        {
          title: 'It counts toward the month',
          text: 'Each day’s revenue adds up to the target, with a projection of how the month should close.',
          alt: 'Daily revenue with the monthly target',
        },
      ],
      note: 'Screens are in Portuguese and use made-up data.',
      demo: {
        title: ['Each clinic only sees', 'its own data.'],
        text: 'The database enforces this, not the interface. Every request runs under a role with no privileges. If it doesn’t say which clinic it belongs to, nothing comes back.',
        prompt: 'Who is asking for the schedule?',
        options: ['Clinic A', 'Clinic B', 'Clinic C', 'Nobody'],
        note: 'Example with made-up data.',
        headers: ['Clinic', 'Patient', 'Time'],
        blocked: 'blocked',
        results: ['3 rows returned', '2 rows returned', '1 row returned', '0 rows returned'],
      },
      moreTitle: 'What else is under the hood',
      more: [
        {
          title: 'Money',
          text: 'Billing through Asaas, with Pix and boleto. Service invoices and Conta Azul kept in sync.',
        },
        {
          title: 'AI at work',
          text: 'Suggests replies, points to the next step on each deal and helps with bank reconciliation.',
        },
        {
          title: 'Releases',
          text: 'New versions go live without downtime. Encrypted backups, with restore drills.',
        },
        {
          title: 'Tools',
          text: 'Bun, Elysia, React 19, TanStack, PostgreSQL 17, Drizzle, Supabase, Docker and Caddy.',
        },
      ],
    },
    pt: {
      title: ['Uma plataforma para', 'a rede inteira.'],
      intro: 'Implantação de unidades, vagas, conversas, agenda, prontuário e financeiro no mesmo lugar, com um espaço separado para cada clínica.',
      links: ['Visitar byevuli.com.br'],
      shotAlt: 'Painel de resultados do By Evuli',
      facts: [
        ['Meu papel', 'Fiz tudo, da pesquisa ao suporte'],
        ['Tipo', 'Projeto de cliente'],
        ['Período', '2026 até hoje'],
      ],
      beforeTitle: 'Antes',
      before:
        'Planilhas, exports de Power BI e uma dúzia de ferramentas soltas. Abrir uma clínica levava semanas de implantação manual, e não havia um número em que todos confiassem.',
      nowTitle: 'Hoje',
      now: 'Um sistema só, da implantação ao financeiro.',
      numbers: [
        ['15', 'unidades com a matriz'],
        ['316', 'rotas web'],
        ['370+', 'mudanças no banco'],
      ],
      stepsTitle: 'Da primeira mensagem à meta do mês',
      steps: [
        {
          title: 'A mensagem chega',
          text: 'WhatsApp e Instagram caem na mesma caixa. Ao lado da conversa ficam o negócio, o lembrete e o que responder agora.',
          alt: 'Conversa com uma paciente e o painel do contato',
        },
        {
          title: 'Vira um negócio no funil',
          text: 'Cada contato tem etapa, valor e responsável. Se um deles fica parado, os dias aparecem no cartão.',
          alt: 'Funil de negócios em quadro',
        },
        {
          title: 'Ganha horário na agenda',
          text: 'Médicos e enfermagem lado a lado, com quem já chegou e o que ainda está livre. No celular também.',
          alt: 'Agenda do dia',
        },
        {
          title: 'Começa o tratamento',
          text: 'Sessões, exames e evolução ficam na ficha da pessoa, sem procurar em outro sistema.',
          alt: 'Ficha de uma paciente',
        },
        {
          title: 'Entra na conta do mês',
          text: 'O faturamento de cada dia soma na meta, com a projeção de como o mês deve fechar.',
          alt: 'Lançamento diário com a meta do mês',
        },
      ],
      note: 'As telas usam dados fictícios.',
      demo: {
        title: ['Cada clínica só vê', 'o que é dela.'],
        text: 'Quem garante isso é o banco de dados, não a tela. Cada pedido roda com um papel sem privilégios. Se faltar dizer de qual clínica ele é, não volta nada.',
        prompt: 'Quem está pedindo a agenda?',
        options: ['Clínica A', 'Clínica B', 'Clínica C', 'Ninguém'],
        note: 'Exemplo com dados inventados.',
        headers: ['Clínica', 'Paciente', 'Horário'],
        blocked: 'bloqueada',
        results: ['3 linhas devolvidas', '2 linhas devolvidas', '1 linha devolvida', '0 linhas devolvidas'],
      },
      moreTitle: 'O que mais tem por baixo',
      more: [
        {
          title: 'Dinheiro',
          text: 'Cobrança pelo Asaas, com Pix e boleto. Nota fiscal de serviço e Conta Azul sincronizados.',
        },
        {
          title: 'IA no trabalho',
          text: 'Sugere respostas, aponta o próximo passo de cada negócio e ajuda na conciliação bancária.',
        },
        {
          title: 'Publicação',
          text: 'Versão nova entra sem tirar o sistema do ar. Backups criptografados, com teste de restauração.',
        },
        {
          title: 'Ferramentas',
          text: 'Bun, Elysia, React 19, TanStack, PostgreSQL 17, Drizzle, Supabase, Docker e Caddy.',
        },
      ],
    },
  },
}
