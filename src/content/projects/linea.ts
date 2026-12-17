import type { Project } from '../types'

export const linea: Project = {
  slug: 'linea',
  name: 'Linea',
  logo: '/brand/linea/linea-logo-lockup-dark.svg',
  status: 'open',
  period: { en: '2026', pt: '2026' },
  role: { en: 'Solo builder · first version: closed beta', pt: 'Construção solo · primeira versão: beta fechado' },
  pitch: {
    en: "A native media companion that shows synced lyrics over whatever you're playing.",
    pt: 'Um companheiro de mídia nativo que mostra letras sincronizadas sobre o que você estiver ouvindo.',
  },
  summary: {
    en: 'Linea notices what is already playing — YouTube, Apple Music, the browser — finds the lyrics and their timing, and floats them over your screen as a native overlay or mini-player. This case covers the first version, for macOS and Windows, whose closed beta is being wound down. Linea is now being rebuilt as open source, adding Linux; only the open version will remain.',
    pt: 'O Linea percebe o que já está tocando — YouTube, Apple Music, o navegador — encontra a letra e o tempo de cada verso e mostra tudo por cima da tela, como overlay nativo ou mini-player. Este case mostra a primeira versão, para macOS e Windows, cujo beta fechado está sendo encerrado. Agora o Linea está sendo refeito como open source, também para Linux; só a versão aberta vai continuar.',
  },
  problem: {
    en: 'Lyrics apps live inside one player, sync badly and feel like web pages glued to the desktop.',
    pt: 'Apps de letra vivem presos a um player, sincronizam mal e parecem páginas web coladas no desktop.',
  },
  solution: {
    en: 'A Rust core with truly native hosts per platform and on-device speech recognition that aligns every word — no audio ever leaves the machine.',
    pt: 'Um núcleo em Rust com hosts nativos de verdade em cada plataforma e reconhecimento de fala no próprio aparelho, que alinha cada palavra — nenhum áudio sai da máquina.',
  },
  highlights: {
    en: [
      'Native hosts per platform: Swift/AppKit overlay on macOS, Win32 + DirectComposition on Windows.',
      'On-device speech recognition on Apple Silicon (MLX) for word-level timestamps.',
      'Lyric-sync calibration pipeline backed by an ASR benchmark ledger.',
      'Beta infrastructure: expiry and update control plus an automated QA matrix.',
    ],
    pt: [
      'Hosts nativos por plataforma: overlay em Swift/AppKit no macOS, Win32 + DirectComposition no Windows.',
      'Reconhecimento de fala no próprio aparelho em Apple Silicon (MLX) para tempo de cada palavra.',
      'Pipeline de calibração de sincronia apoiado em um registro de benchmarks de ASR.',
      'Infraestrutura de beta: controle de expiração e atualização e uma matriz de QA automatizada.',
    ],
  },
  metrics: [
    { value: 67, suffix: 'k', label: { en: 'lines of Rust', pt: 'linhas de Rust' } },
    { value: 2, label: { en: 'native hosts', pt: 'hosts nativos' } },
    { value: 5, label: { en: 'lyric sources', pt: 'fontes de letra' } },
    { value: 100, suffix: '%', label: { en: 'on-device speech', pt: 'fala processada local' } },
  ],
  stack: ['Rust', 'Tauri', 'Swift', 'AppKit', 'Win32', 'DirectComposition', 'Svelte', 'MLX', 'Bun'],
  integrations: ['Apple Music', 'YouTube', 'LRCLIB'],
  palette: { bg: '#0f1115', accent: '#5b7cfa', accent2: '#d9e0ea' },
  shape: 'waves',
  cta: {
    label: { en: 'Open-source rebuild on GitHub', pt: 'Reconstrução open source no GitHub' },
    url: 'https://github.com/gabrielaguiar96/linea',
  },
  screens: [
    { src: 'linea/mode-col', localized: true, alt: { en: 'Linea column mode: synced lyrics over the album cover', pt: 'Modo coluna do Linea: letra sincronizada sobre a capa' } },
    { src: 'linea/instrumental', localized: true, alt: { en: 'Linea during an instrumental break', pt: 'Linea durante um trecho instrumental' } },
    { src: 'linea/queue', localized: true, alt: { en: 'Linea play queue', pt: 'Fila de reprodução do Linea' } },
    { src: 'linea/search', localized: true, alt: { en: 'Linea search across albums and videos', pt: 'Busca do Linea em álbuns e vídeos' } },
  ],
  credit: {
    en: 'Music and artwork in screenshots: Josh Woodward (joshwoodward.com), CC BY 4.0 — artwork adapted (cropped).',
    pt: 'Músicas e capas nas capturas: Josh Woodward (joshwoodward.com), CC BY 4.0 — capas adaptadas (recortadas).',
  },
  video: {
    mp4: '/media/linea/attached.mp4',
    webm: '/media/linea/attached.webm',
    poster: '/media/linea/attached-poster.jpg',
    title: { en: 'Attached mode', pt: 'Modo acoplado' },
    caption: {
      en: 'Linea riding on top of a YouTube music video: synced lyrics as native subtitles, recorded live from the app.',
      pt: 'O Linea sobre um clipe no YouTube: letra sincronizada como legenda nativa, gravado ao vivo no app.',
    },
    credit: {
      en: '"Saboteurs" by Josh Woodward (joshwoodward.com), music video youtube.com/watch?v=8Vx18EO_7gA, CC BY 4.0 — screen recording with Linea subtitles over the original.',
      pt: '"Saboteurs" de Josh Woodward (joshwoodward.com), clipe youtube.com/watch?v=8Vx18EO_7gA, CC BY 4.0 — gravação de tela com legendas do Linea sobre o original.',
    },
  },
  arch: {
    nodes: [
      { id: 'player', label: 'Player', x: 90, y: 110 },
      { id: 'bridge', label: 'Media bridge', x: 90, y: 300 },
      { id: 'core', label: 'Rust core', x: 350, y: 205 },
      { id: 'lyrics', label: 'Lyric sources', x: 600, y: 80 },
      { id: 'asr', label: 'On-device ASR', x: 620, y: 205 },
      { id: 'mac', label: 'Swift overlay', x: 560, y: 330 },
      { id: 'win', label: 'DirectComposition', x: 350, y: 370 },
    ],
    edges: [['player', 'bridge'], ['bridge', 'core'], ['core', 'lyrics'], ['core', 'asr'], ['core', 'mac'], ['core', 'win']],
  },
}
