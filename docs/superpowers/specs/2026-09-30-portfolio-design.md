# Portfolio Pessoal — Gabriel Aguiar Fernandes — Design

Data: 2026-09-30 · Status: aguardando revisão

## 1. Objetivo

Site pessoal, cinemático e bilíngue (EN padrão, PT), que posiciona Gabriel como
**AI Builder com base em People Ops**: alguém de RH/Psicologia que, desde o início
de 2026, constrói com IA produtos que estão em produção e são usados de verdade.

Sucesso = um recrutador ou fundador, em ~60 s no celular, entende (a) quem ele é,
(b) que os projetos são reais e grandes, (c) como falar com ele. E o site em si
serve de prova de capacidade técnica/visual.

## 2. Conteúdo

### Projetos em destaque (capítulos em tela cheia + página de case)

| Ordem | Projeto | Estado | CTA | Paleta |
|---|---|---|---|---|
| 1 | **by-evuli** — plataforma de operação para rede de clínicas licenciadas | Live | LP do by-evuli (URL a definir, Gabriel está criando) | `#155ce4` |
| 2 | **Linea** — companheiro de mídia nativo (letras sincronizadas, overlay) | Beta privado | LP do Linea (URL a definir) | Ink `#0F1115`, Linea Blue `#5B7CFA` |
| 3 | **MoveUp People** — HRIS completo construído por quem é de RH | Em uso interno | sem link (case no próprio site) | `#c81e6a` |
| 4 | **Sou Leão** — portal de notícias do Fortaleza com pipeline editorial autônomo | Live público | https://www.souleao.com.br | `#071d49`, `#d71920`, `#f7d36b` |

Métricas por projeto (em vez de contagem de commits):
- by-evuli: ~370 migrations SQL, ~316 rotas web, 8 domínios de servidor, ~14 licenciados ativos; Asaas/Pix/boleto, WhatsApp, Instagram, Conta Azul, NFS-e, IA.
- Linea: ~67k linhas de Rust, 2 hosts nativos (Swift/AppKit, Win32/DirectComposition), ASR on-device (MLX), 5 fontes de letras.
- MoveUp People: 105 páginas, 644 rotas de API, 324 migrations; Slack, DocuSign, LinkedIn, Google, IA.
- Sou Leão: 24 páginas, 14 cron jobs (live match a cada minuto, loop editorial a cada 5 min), validadores anti-alucinação.

"Milhares de commits" aparece uma única vez, no hero, agregado.

### Faixa "Também construí" (cards menores)
MoveUp League (interno), MoveUp Arcade (interno), RadarVaga (link workers.dev),
grid-blast (protótipo Godot), Cookie Alerta (peça de marca).

### Excluídos
Dofus (ToS), bi-mvp e conta-azul-exploracao (dados reais), Footlify (parceiro),
Newsletter, videosuperdicas, crm-core (absorvido no by-evuli), pastas vazias.

### Sobre + trajetória
Psicologia (UNIFOR) → MBA Gestão de Pessoas → CNA/Oowlish → Odds Scanner (HR Manager,
2021–24) → Diageo (2024–25) → MoveUp Media (People Ops, mar/2025 – set/2026) →
AI Builder (2026–). Fortaleza, remoto, PT nativo / EN fluente. Fonte: `~/Documents/job-hunting/cv-*.md`.

### Contato
E-mail (gabrielaguiar96@gmail.com) e LinkedIn, ambos visíveis. Link para CV em PDF (opcional, se Gabriel indicar qual).

## 3. Experiência visual

- **Hero:** cena WebGL de partículas (Three.js) que reage ao cursor/giroscópio; no scroll,
  as partículas se reorganizam em uma forma-assinatura de cada projeto
  (rede de clínicas → constelação; Linea → ondas de áudio/linhas de letra;
  People → organograma; Sou Leão → campo/placar). A cor de fundo transiciona para a paleta do capítulo.
- **Capítulos:** pin com GSAP ScrollTrigger; logo, pitch, badge de estado, métricas com contador animado,
  stack em chips, mockup flutuando em perspectiva com parallax.
- **Mockups:**
  - MoveUp People: prints reais do app rodando local contra o banco anonimizado do PC de casa,
    com pós-processamento (nomes → fictícios, fotos → avatares de iniciais, e-mails genéricos,
    lixo de teste removido). Em `assets/screens/moveup-people/` (light + `dark-*`, 2880×1800).
  - by-evuli: sem prints; logo, paleta, métricas e ilustração abstrata; CTA para a LP.
    Nunca prints de produção nem o vídeo `evuli-video-socios`.
  - Linea: brand pack de `lyric-overlay-plus-master/docs/assets/brand/` + mockup do overlay.
    Nunca os `.wav` nem arte de álbum da raiz do repo.
  - Sou Leão: capturas do site público.
- **Páginas de case** (`/en/work/<slug>`, `/pt/work/<slug>`): problema → solução → arquitetura
  (diagrama SVG animado) → destaques → stack → CTA.
- Scroll suave (Lenis), cursor customizado no desktop, transições de página (View Transitions do Astro).
- Tipografia display grande + sans neutra (Google Fonts, self-hosted via Astro).

## 4. Arquitetura

- **Astro** (output estático), TypeScript. Rotas `/en/...` e `/pt/...`; `/` redireciona por `Accept-Language` com fallback EN (client-side, pois é estático).
- **Ilhas:** a cena Three.js e o GSAP rodam apenas como scripts cliente carregados após o primeiro paint (`requestIdleCallback`/dynamic import). Sem React.
- **Conteúdo:** `src/content/projects/<slug>.ts`, um arquivo tipado por projeto com campos `{ en, pt }` lado a lado; `src/content/site.ts` para textos gerais. Tipo impede idioma faltante.
- **Assets:** copiados para `public/brand/<slug>/` (apenas logos/brand pack listados acima).
- **Deploy:** Cloudflare Workers static assets via `wrangler deploy` (conta do Gabriel, autorizado). Domínio: `*.workers.dev` inicialmente; domínio próprio fica para depois.

## 5. Performance e acessibilidade (requisitos)

- LCP < 2,5 s e CLS < 0,1 em mobile (Lighthouse mobile ≥ 90 em performance).
- Fallback estático (imagem/gradiente pôster) para `prefers-reduced-motion`, ausência de WebGL e dispositivos fracos (`hardwareConcurrency <= 4` ou `deviceMemory <= 4`).
- Conteúdo 100% legível sem JavaScript. Contraste AA. Navegação por teclado.
- DPR do canvas limitado a 2; pausa do render loop quando fora da tela/aba oculta.

## 6. Verificação

- `astro check` + build via `on-pc`.
- Revisão visual no browser pane (desktop e mobile 375px, claro de movimento reduzido).
- Lighthouse mobile na URL publicada.

## 7. Pendências conhecidas

- URLs das LPs do Linea e do by-evuli (placeholder até Gabriel enviar).
