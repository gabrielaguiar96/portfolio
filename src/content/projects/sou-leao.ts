import type { LeaoDemo, Project } from '../types'

export const souLeao: Project<LeaoDemo> = {
  slug: 'sou-leao',
  name: 'Sou Leão',
  color: '#0a2c86',
  tint: '#ffd95e',
  columns: [7, 5, 5, 7],
  links: [
    {
      url: 'https://www.souleao.com.br',
    },
  ],
  status: {
    en: 'Live',
    pt: 'No ar',
  },
  home: {
    en: {
      audience: 'Fans',
      who: ['Fortaleza', 'fans.'],
      line: 'Fortaleza football news from an AI-run newsroom.',
      title: ['AI writes, then checks', 'before publishing.'],
      beforeLabel: 'Before',
      before: 'One person can’t keep up with a club that plays twice a week.',
      builtLabel: 'What I built',
      built: 'A newsroom that runs all day. If the data doesn’t back a claim, it doesn’t go out.',
      numbers: [
        ['1 min', 'live match refresh'],
        ['14', 'scheduled jobs'],
        ['24', 'page types'],
      ],
    },
    pt: {
      audience: 'Torcida',
      who: ['quem torce', 'pelo Fortaleza.'],
      line: 'Redação movida a IA que cobre o Fortaleza.',
      title: ['A IA escreve e checa', 'antes de publicar.'],
      beforeLabel: 'Antes',
      before: 'Uma pessoa só não acompanha um clube que joga duas vezes por semana.',
      builtLabel: 'O que construí',
      built: 'Uma redação que roda o dia inteiro. Se os dados não sustentam uma afirmação, ela não sai.',
      numbers: [
        ['1 min', 'para atualizar o jogo ao vivo'],
        ['14', 'tarefas automáticas'],
        ['24', 'tipos de página'],
      ],
    },
  },
  page: {
    en: {
      title: ['A newsroom that', 'checks before it posts.'],
      intro: 'News, matches and stats about Fortaleza, all day long. AI finds the story, writes it, checks the facts and only then publishes.',
      links: ['Visit souleao.com.br'],
      shotAlt: 'Sou Leão front page',
      facts: [
        ['My role', 'Founder and builder'],
        ['Type', 'My own project'],
        ['Period', '2026 to now'],
      ],
      beforeTitle: 'Before',
      before: 'Club news sites tend to be slow, clickbait or full of ads. And one person alone can’t keep up with a team that plays twice a week.',
      nowTitle: 'Now',
      now: 'A newsroom that runs by itself, with limits on what it can claim.',
      numbers: [
        ['1 min', 'live match refresh'],
        ['14', 'scheduled jobs'],
        ['24', 'page types'],
      ],
      stepsTitle: 'What fans find',
      steps: [
        {
          title: 'Today’s news',
          text: 'Headline, summary and photo credit. If it came from another outlet, the text keeps to the facts and names the source.',
          alt: 'Article about Fortaleza’s transfer market',
        },
        {
          title: 'The next match',
          text: 'Date, venue and broadcast. When the channel isn’t out yet, the page says so.',
          alt: 'Next match page',
        },
        {
          title: 'The match, after the whistle',
          text: 'Score, goals, line-ups and the numbers for both teams.',
          alt: 'Match page against Criciúma',
        },
        {
          title: 'The whole season',
          text: 'Home and away record, top scorers and streaks, no spreadsheet needed.',
          alt: 'Fortaleza stats for the 2026 Série B',
        },
      ],
      note: 'Screens are in Portuguese, from the live site on December 23, 2026.',
      demo: {
        title: ['If the data doesn’t back it,', 'it doesn’t go out.'],
        text: 'There is a check between writing and publishing. Dates, scores, standings and line-ups are compared with match data. Whatever doesn’t match stays out.',
        prompt: 'Pick a sentence to check',
        options: ['About the score', 'About the table', 'About TV'],
        note: 'Illustrative example, using data published on the site.',
        stages: ['Discover', 'Write', 'Check', 'Publish'],
        dataLabel: 'What the data says',
        checks: [
          {
            sentence: 'Fortaleza beat Criciúma 2–0 at Castelão.',
            data: 'Match on November 28: 2–0, at Arena Castelão.',
            passes: true,
            verdict: 'Published',
            reason: 'The data confirms it.',
          },
          {
            sentence: 'Fortaleza finished second in Série B.',
            data: 'Final table: 4th place, 65 points in 38 matches.',
            passes: false,
            verdict: 'Blocked',
            reason: 'The table says otherwise.',
          },
          {
            sentence: 'The opener against Itapipoca will be on free TV.',
            data: 'Channels haven’t been announced yet.',
            passes: false,
            verdict: 'Blocked',
            reason: 'Nobody has confirmed it yet.',
          },
        ],
      },
      moreTitle: 'What else is under the hood',
      more: [
        {
          title: 'Live',
          text: 'On match days, the article is rebuilt every minute with data from several sources.',
        },
        {
          title: 'Easy to find',
          text: 'News sitemap, RSS and topic pages, like a large news site.',
        },
        {
          title: 'Where the data comes from',
          text: 'ESPN, Sofascore and 365Scores. Text goes through models via OpenRouter and Mistral.',
        },
        {
          title: 'Tools',
          text: 'Next.js 16, React 19, Chakra UI, ECharts, Supabase, Playwright and Cloudflare.',
        },
      ],
    },
    pt: {
      title: ['Uma redação que', 'checa antes de sair.'],
      intro: 'Notícia, jogo e estatística do Fortaleza, o dia inteiro. A IA encontra a pauta, escreve, confere os fatos e só então publica.',
      links: ['Visitar souleao.com.br'],
      shotAlt: 'Capa do Sou Leão',
      facts: [
        ['Meu papel', 'Fundador e construtor'],
        ['Tipo', 'Projeto próprio'],
        ['Período', '2026 até hoje'],
      ],
      beforeTitle: 'Antes',
      before:
        'Sites de clube costumam ser lentos, caça-cliques ou cheios de anúncio. E uma pessoa sozinha não acompanha um time que joga duas vezes por semana.',
      nowTitle: 'Hoje',
      now: 'Uma redação que roda sozinha, com limite para o que pode afirmar.',
      numbers: [
        ['1 min', 'para atualizar o jogo ao vivo'],
        ['14', 'tarefas automáticas'],
        ['24', 'tipos de página'],
      ],
      stepsTitle: 'O que o torcedor encontra',
      steps: [
        {
          title: 'A notícia do dia',
          text: 'Título, resumo e fonte da foto. Se veio de outro veículo, o texto preserva o fato e indica a origem.',
          alt: 'Matéria sobre o mercado do Fortaleza',
        },
        {
          title: 'O próximo jogo',
          text: 'Data, local e transmissão. Quando o canal ainda não saiu, a página diz isso.',
          alt: 'Página do próximo jogo',
        },
        {
          title: 'O jogo, depois do apito',
          text: 'Placar, gols, escalação e os números dos dois times.',
          alt: 'Página da partida contra o Criciúma',
        },
        {
          title: 'A temporada inteira',
          text: 'A campanha em casa e fora, a artilharia e as sequências, sem planilha.',
          alt: 'Estatísticas do Fortaleza na Série B 2026',
        },
      ],
      note: 'Telas do site no ar em 23 de dezembro de 2026.',
      demo: {
        title: ['Sem dado que confirme,', 'a frase não sai.'],
        text: 'Entre escrever e publicar existe uma checagem. Datas, placares, tabela e escalação são comparados com os dados do jogo. O que não bate fica de fora.',
        prompt: 'Escolha uma frase para checar',
        options: ['Sobre o placar', 'Sobre a tabela', 'Sobre a TV'],
        note: 'Exemplo ilustrativo, com dados publicados no site.',
        stages: ['Descobre', 'Escreve', 'Checa', 'Publica'],
        dataLabel: 'O que os dados dizem',
        checks: [
          {
            sentence: 'O Fortaleza venceu o Criciúma por 2 a 0 no Castelão.',
            data: 'Partida de 28 de novembro: 2 x 0, na Arena Castelão.',
            passes: true,
            verdict: 'Publicada',
            reason: 'Os dados confirmam.',
          },
          {
            sentence: 'O Fortaleza terminou a Série B em segundo lugar.',
            data: 'Tabela final: 4º lugar, com 65 pontos em 38 jogos.',
            passes: false,
            verdict: 'Barrada',
            reason: 'A tabela diz outra coisa.',
          },
          {
            sentence: 'A estreia contra o Itapipoca vai passar na TV aberta.',
            data: 'Os canais ainda não foram divulgados.',
            passes: false,
            verdict: 'Barrada',
            reason: 'Ninguém confirmou ainda.',
          },
        ],
      },
      moreTitle: 'O que mais tem por baixo',
      more: [
        {
          title: 'Ao vivo',
          text: 'Em dia de jogo, a matéria é refeita a cada minuto com dados de várias fontes.',
        },
        {
          title: 'Para ser encontrado',
          text: 'Sitemap de notícias, RSS e páginas de assunto, como um portal grande.',
        },
        {
          title: 'De onde vêm os dados',
          text: 'ESPN, Sofascore e 365Scores. Os textos passam por modelos via OpenRouter e Mistral.',
        },
        {
          title: 'Ferramentas',
          text: 'Next.js 16, React 19, Chakra UI, ECharts, Supabase, Playwright e Cloudflare.',
        },
      ],
    },
  },
}
