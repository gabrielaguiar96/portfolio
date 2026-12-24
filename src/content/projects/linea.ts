import type { LineaDemo, Project } from '../types'

export const linea: Project<LineaDemo> = {
  slug: 'linea',
  name: 'Linea',
  color: '#b70000',
  tint: '#ffc9bf',
  columns: [5, 7, 12],
  links: [
    {
      url: 'https://github.com/gabrielaguiar96/linea',
      github: true,
    },
  ],
  code: 'https://github.com/gabrielaguiar96/linea',
  status: {
    en: 'In progress',
    pt: 'Em construção',
  },
  home: {
    en: {
      audience: 'Music',
      who: ['people who', 'sing along.'],
      line: 'Lyrics in sync with what your computer is playing.',
      title: ['Lyrics on top', 'of everything.'],
      beforeLabel: 'Before',
      before: 'Lyrics apps live inside one player and sync badly.',
      builtLabel: 'What I built',
      built: 'It notices what’s already playing on your computer and shows each line at the right time.',
      numbers: [
        ['67k', 'lines of Rust'],
        ['5', 'lyric sources'],
        ['2', 'systems: Mac and Windows'],
      ],
      code: 'Code on GitHub',
      note: 'The numbers are from the first version. The public code is a rebuild. Songs and artwork (adapted): <a href="https://www.joshwoodward.com" target="_blank" rel="noopener">Josh Woodward</a>, CC&nbsp;BY&nbsp;4.0',
    },
    pt: {
      audience: 'Música',
      who: ['quem canta', 'junto.'],
      line: 'Letras em sincronia com o que está tocando.',
      title: ['A letra aparece', 'por cima de tudo.'],
      beforeLabel: 'Antes',
      before: 'Apps de letra vivem presos a um player e sincronizam mal.',
      builtLabel: 'O que construí',
      built: 'Percebe o que já está tocando no computador e mostra cada verso na hora certa.',
      numbers: [
        ['67 mil', 'linhas de Rust'],
        ['5', 'fontes de letra'],
        ['2', 'sistemas: Mac e Windows'],
      ],
      code: 'Código no GitHub',
      note: 'Os números são da primeira versão. O código aberto é uma reconstrução. Músicas e capa (adaptada): <a href="https://www.joshwoodward.com" target="_blank" rel="noopener">Josh Woodward</a>, CC&nbsp;BY&nbsp;4.0',
    },
  },
  page: {
    en: {
      title: ['Lyrics on top', 'of everything.'],
      intro:
        'Linea notices what’s already playing on your computer, finds the lyrics and shows each line at the right time, in a window that floats above the rest.',
      links: ['Code on GitHub'],
      shotAlt: 'Linea’s wide window, with artwork and lyrics',
      facts: [
        ['My role', 'Solo builder'],
        ['Type', 'Open source, MIT license'],
        ['Period', '2026 to now'],
      ],
      beforeTitle: 'Before',
      before: 'Lyrics apps live inside one player, sync badly and feel like a web page glued to the desktop.',
      nowTitle: 'Now',
      now: 'I’m rebuilding Linea in the open, now for Linux too. The numbers are from the first version, for Mac and Windows.',
      numbers: [
        ['67k', 'lines of Rust'],
        ['5', 'lyric sources'],
        ['2', 'systems'],
      ],
      stepsTitle: 'What the first version could already do',
      steps: [
        {
          title: 'Every word on time',
          text: 'Each word lights up as it’s sung. The timing comes from speech recognition running on the computer itself.',
          alt: 'A line lighting up word by word',
        },
        {
          title: 'Subtitles for the video',
          text: 'With a video open in the browser, the lyrics follow its window, like subtitles.',
          alt: 'Linea on top of a YouTube video',
        },
        {
          title: 'Lyrics, breaks, queue and search',
          text: 'The window changes with the music. The artwork becomes the background, and everything stays the same size.',
          alt: 'Four screens from the first version of Linea',
        },
      ],
      note: 'The first version was a closed beta, which is being wound down. Songs and artwork (adapted): <a href="https://www.joshwoodward.com" target="_blank" rel="noopener">Josh Woodward</a>, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC&nbsp;BY&nbsp;4.0</a>. Video: <a href="https://www.youtube.com/watch?v=8Vx18EO_7gA" target="_blank" rel="noopener">Saboteurs</a>, also by Josh Woodward, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC&nbsp;BY&nbsp;4.0</a>, with Linea’s subtitles on top.',
      demo: {
        title: ['Three windows,', 'the same song.'],
        text: 'In the open version, you choose how much room the lyrics take. Sing along with the big window or keep just a bar while you work.',
        prompt: 'Pick a window',
        options: ['Wide', 'Column', 'Bar'],
        note: 'Screens from the open version.',
        captions: ['Artwork on one side, lyrics on the other.', 'Just the lyrics, upright, in a corner of the screen.', 'One line at a time, out of the way.'],
      },
      moreTitle: 'What was under the hood in the first version',
      more: [
        {
          title: 'Nothing leaves the computer',
          text: 'Speech recognition runs on the Mac itself, with MLX. No audio is sent anywhere.',
        },
        {
          title: 'Built for each system',
          text: 'Swift and AppKit on Mac. Win32 and DirectComposition on Windows. One Rust core for both.',
        },
        {
          title: 'Measured sync',
          text: 'Every change to lyric timing went through a log of speech recognition tests.',
        },
        {
          title: 'Tools',
          text: 'Rust, Tauri, Svelte, Swift, MLX and Bun, with Apple Music, YouTube and LRCLIB.',
        },
      ],
    },
    pt: {
      title: ['A letra aparece', 'por cima de tudo.'],
      intro:
        'O Linea percebe o que já está tocando no computador, encontra a letra e mostra cada verso na hora certa, em uma janela que fica por cima do resto.',
      links: ['Código no GitHub'],
      shotAlt: 'Linea na janela larga, com a capa e a letra',
      facts: [
        ['Meu papel', 'Construo sozinho'],
        ['Tipo', 'Código aberto, licença MIT'],
        ['Período', '2026 até hoje'],
      ],
      beforeTitle: 'Antes',
      before: 'Apps de letra vivem presos a um player, sincronizam mal e parecem uma página da web colada no computador.',
      nowTitle: 'Hoje',
      now: 'Estou refazendo o Linea com o código aberto, agora também para Linux. Os números são da primeira versão, para Mac e Windows.',
      numbers: [
        ['67 mil', 'linhas de Rust'],
        ['5', 'fontes de letra'],
        ['2', 'sistemas'],
      ],
      stepsTitle: 'O que a primeira versão já fazia',
      steps: [
        {
          title: 'Acerta cada palavra',
          text: 'A palavra acende no momento em que é cantada. O tempo vem de um reconhecimento de fala que roda no próprio computador.',
          alt: 'Verso acendendo palavra por palavra',
        },
        {
          title: 'Vira legenda do clipe',
          text: 'Com um vídeo aberto no navegador, a letra acompanha a janela dele, como legenda.',
          alt: 'Linea sobre um clipe no YouTube',
        },
        {
          title: 'Letra, pausa, fila e busca',
          text: 'A janela muda conforme a música. A capa vira o fundo, e tudo fica no mesmo tamanho.',
          alt: 'Quatro telas da primeira versão do Linea',
        },
      ],
      note: 'A primeira versão foi um beta fechado, que está sendo encerrado. Músicas e capas (adaptadas): <a href="https://www.joshwoodward.com" target="_blank" rel="noopener">Josh Woodward</a>, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC&nbsp;BY&nbsp;4.0</a>. Clipe: <a href="https://www.youtube.com/watch?v=8Vx18EO_7gA" target="_blank" rel="noopener">Saboteurs</a>, também de Josh Woodward, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC&nbsp;BY&nbsp;4.0</a>, com as legendas do Linea por cima.',
      demo: {
        title: ['Três janelas,', 'a mesma música.'],
        text: 'Na versão aberta, a pessoa escolhe quanto espaço a letra ocupa. Dá para cantar junto com a janela grande ou deixar só uma barra enquanto trabalha.',
        prompt: 'Escolha a janela',
        options: ['Larga', 'Coluna', 'Barra'],
        note: 'Telas da versão aberta.',
        captions: ['Capa de um lado, letra do outro.', 'Só a letra, em pé, no canto da tela.', 'Um verso por vez, sem atrapalhar.'],
      },
      moreTitle: 'O que tinha por baixo da primeira versão',
      more: [
        {
          title: 'Nada sai do computador',
          text: 'O reconhecimento de fala roda no próprio Mac, com MLX. Nenhum áudio é enviado.',
        },
        {
          title: 'Feito para cada sistema',
          text: 'Swift e AppKit no Mac. Win32 e DirectComposition no Windows. Um núcleo em Rust para os dois.',
        },
        {
          title: 'Sincronia medida',
          text: 'Cada ajuste no tempo da letra passava por um registro de testes de reconhecimento de fala.',
        },
        {
          title: 'Ferramentas',
          text: 'Rust, Tauri, Svelte, Swift, MLX e Bun, com Apple Music, YouTube e LRCLIB.',
        },
      ],
    },
  },
}
