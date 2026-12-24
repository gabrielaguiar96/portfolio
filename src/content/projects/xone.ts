import type { Project, XoneDemo, XoneExtra } from '../types'

export const xone: Project<XoneDemo, XoneExtra> = {
  slug: 'xone',
  name: 'xone',
  color: '#0b6b35',
  tint: '#b9f5cf',
  columns: [7, 5, 6, 6],
  links: [
    {
      url: 'https://github.com/dlundqvist/xone',
      github: true,
    },
    {
      url: 'https://github.com/dlundqvist/xone/pulls?q=is%3Apr+is%3Amerged+author%3Agabrielaguiar96',
    },
  ],
  code: 'https://github.com/dlundqvist/xone/pulls?q=is%3Apr+is%3Amerged+author%3Agabrielaguiar96',
  status: {
    en: 'I help maintain it',
    pt: 'Ajudo a manter',
  },
  home: {
    en: {
      audience: 'Linux',
      who: ['people who', 'game on Linux.'],
      line: 'The driver that connects Xbox controllers to Linux.',
      title: ['Xbox controllers,', 'working on Linux.'],
      beforeLabel: 'The project',
      before: 'An open-source driver for Xbox One and Series X|S controllers and accessories.',
      builtLabel: 'What I do',
      built: 'I help maintain it. I fix wireless adapter bugs, test on my own hardware and published version 0.6.0.',
      numbers: [
        ['28', 'of my changes merged'],
        ['1,027', 'stars on the project'],
        ['0.6.0', 'the version I published'],
      ],
      code: 'My changes',
      note: 'The project is owned by dlundqvist.',
    },
    pt: {
      audience: 'Linux',
      who: ['quem joga', 'no Linux.'],
      line: 'O driver que liga o controle do Xbox ao Linux.',
      title: ['Controle de Xbox', 'funcionando no Linux.'],
      beforeLabel: 'O projeto',
      before: 'Um driver de código aberto para os controles e acessórios do Xbox One e Series X|S.',
      builtLabel: 'O que eu faço',
      built: 'Ajudo a manter. Corrijo falhas do adaptador sem fio, testo no meu próprio equipamento e publiquei a versão 0.6.0.',
      numbers: [
        ['28', 'mudanças minhas aceitas'],
        ['1.027', 'estrelas no projeto'],
        ['0.6.0', 'versão que publiquei'],
      ],
      code: 'Minhas mudanças',
      note: 'O projeto é de dlundqvist.',
    },
  },
  page: {
    en: {
      title: ['Xbox controllers', 'that work on Linux.'],
      intro:
        'xone is the open-source driver that connects Xbox One and Series X|S controllers and accessories to Linux. The project is owned by dlundqvist, and I help maintain it.',
      links: ['View on GitHub', 'My changes'],
      shotAlt: 'Part of a change to xone',
      facts: [
        ['My role', 'I contribute code and releases'],
        ['Type', 'Open source, by dlundqvist'],
        ['Period', 'November 2026 to now'],
      ],
      beforeTitle: 'The project',
      before:
        'A driver runs inside the system. When it fails, it isn’t only the controller that stops. The computer can hang on suspend or refuse to shut down.',
      nowTitle: 'What I do',
      now: 'I find the cause, test it on my own hardware and publish the release.',
      numbers: [
        ['28', 'of my changes merged'],
        ['1,027', 'stars on the project'],
        ['0.6.0', 'the version I published'],
      ],
      stepsTitle: 'From bug to published release',
      steps: [
        {
          title: 'I find the cause',
          text: 'This code keeps a USB request that was never sent from trapping the driver forever and stopping the PC from shutting down.',
        },
        {
          title: 'I test on real hardware',
          text: 'I use the actual controllers and adapter. Whatever I couldn’t test is written down too.',
        },
        {
          title: 'I send the change',
          text: 'Each one solves a single thing and is public, with its explanation and test.',
        },
        {
          title: 'It ships',
          text: '0.6.0 brings together my changes and those of 15 other people.',
        },
      ],
      demo: {
        title: ['What changed', 'for players.'],
        text: 'Four bugs I fixed in the driver. Times were measured on my own hardware, before and after each change.',
        prompt: 'What was wrong?',
        options: ['Slow adapter', 'Stuck controller', 'PC won’t shut down', 'Headset hang'],
        note: 'Measurements and tests are described in each change.',
        before: 'Before',
        now: 'Now',
        change: 'Change',
        changes: 'Changes',
        fixes: [
          {
            before: '5 s',
            beforeText: 'The adapter was unplugged and the driver still waited for the controllers to answer.',
            now: '0.75 s',
            nowText: 'If the adapter is gone, the driver doesn’t wait. It comes back almost at once.',
            prs: [253],
          },
          {
            before: 'Replug only',
            beforeText: 'If the connection failed early on, the controller only came back after replugging the adapter.',
            now: 'By itself',
            nowText: 'When the controller tries again, the driver drops the stuck connection and opens another.',
            prs: [243, 252],
          },
          {
            before: 'Stuck',
            beforeText: 'A USB request that was never sent stayed on the list, and the driver waited for it forever.',
            now: 'Free',
            nowText: 'A request that fails leaves the list right away, and the shutdown goes on.',
            prs: [241],
          },
          {
            before: 'No end',
            beforeText: 'When the headset was removed, the driver waited for every program to let go of the sound card.',
            now: 'About 1 s',
            nowText: 'The headset goes away at once, and the card is freed when the last program closes.',
            prs: [277],
          },
        ],
      },
      moreTitle: 'What else matters here',
      more: [
        {
          title: 'The work of many people',
          text: 'The driver is dlundqvist’s. In 0.6.0, the idle timeout is by RSapeliuk and the option to turn off rumble is by joonaskokko.',
        },
        {
          title: 'Maintenance resumed',
          text: 'The project carried a notice saying it was unmaintained. In December it started getting releases again.',
        },
        {
          title: 'AI, with review',
          text: 'I use AI to investigate and write. I review it and test on the hardware before sending.',
        },
        {
          title: 'Tools',
          text: 'C, Linux kernel modules, USB, DKMS and GitHub.',
        },
      ],
      tests: {
        title: 'Version 0.6.0 testing',
        items: [
          {
            label: '045e:02fe adapter',
            tested: true,
          },
          {
            label: 'Xbox One S controller',
            tested: true,
          },
          {
            label: 'Series X|S controller with headset',
            tested: true,
          },
          {
            label: 'Linux 7.2.14, with full suspend',
            tested: true,
          },
          {
            label: 'Linux 7.4, in a virtual machine',
            tested: true,
          },
          {
            label: 'Older 045e:02e6 adapter',
            tested: false,
          },
        ],
        tested: 'tested',
        notTested: 'not retested',
      },
      mergedTitle: '5 of the 28 changes',
      release: {
        name: 'xone 0.6.0',
        date: 'December 23, 2026',
        items: [
          'The wireless adapter recovers better after a reboot or a suspend',
          'Stuck controllers reconnect without replugging the adapter',
          'The adapter sleeps when nobody is playing',
          'Builds on Linux 7.4, by ProjectSynchro',
        ],
        link: 'See the release',
      },
    },
    pt: {
      title: ['Controle de Xbox', 'que funciona no Linux.'],
      intro:
        'O xone é o driver de código aberto que liga os controles e acessórios do Xbox One e Series X|S ao Linux. O projeto é de dlundqvist, e eu ajudo a manter.',
      links: ['Ver no GitHub', 'Minhas mudanças'],
      shotAlt: 'Trecho de uma mudança no xone',
      facts: [
        ['Meu papel', 'Colaboro com código e versões'],
        ['Tipo', 'Código aberto, de dlundqvist'],
        ['Período', 'Novembro de 2026 até hoje'],
      ],
      beforeTitle: 'O projeto',
      before: 'Um driver roda dentro do sistema. Quando ele erra, não é só o controle que para. O computador pode travar ao suspender ou não desligar.',
      nowTitle: 'O que eu faço',
      now: 'Encontro a causa, testo no meu equipamento e publico a versão.',
      numbers: [
        ['28', 'mudanças minhas aceitas'],
        ['1.027', 'estrelas no projeto'],
        ['0.6.0', 'versão que publiquei'],
      ],
      stepsTitle: 'Do defeito à versão publicada',
      steps: [
        {
          title: 'Acho a causa',
          text: 'Este trecho evita que um pedido USB nunca enviado prenda o driver para sempre e impeça o PC de desligar.',
        },
        {
          title: 'Testo no aparelho',
          text: 'Uso os controles e o adaptador de verdade. O que não deu para testar também fica escrito.',
        },
        {
          title: 'Mando a mudança',
          text: 'Cada uma resolve uma coisa só e fica pública, com a explicação e o teste.',
        },
        {
          title: 'Sai na versão',
          text: 'A 0.6.0 reúne as minhas mudanças e as de outras 15 pessoas.',
        },
      ],
      note: 'O código e os títulos das mudanças estão em inglês, como no projeto.',
      demo: {
        title: ['O que mudou', 'para quem joga.'],
        text: 'Quatro defeitos que consertei no driver. Os tempos foram medidos no meu próprio equipamento, antes e depois de cada mudança.',
        prompt: 'Qual era o problema?',
        options: ['Adaptador lento', 'Controle travado', 'PC sem desligar', 'Fone preso'],
        note: 'Medidas e testes estão descritos em cada mudança.',
        before: 'Antes',
        now: 'Agora',
        change: 'Mudança',
        changes: 'Mudanças',
        fixes: [
          {
            before: '5 s',
            beforeText: 'O adaptador era tirado da porta e o driver ainda esperava uma resposta dos controles.',
            now: '0,75 s',
            nowText: 'Se o adaptador já saiu, o driver não espera. Ele volta quase na hora.',
            prs: [253],
          },
          {
            before: 'Só tirando',
            beforeText: 'Se a conexão falhasse no começo, o controle só voltava tirando e recolocando o adaptador.',
            now: 'Sozinho',
            nowText: 'Quando o controle tenta de novo, o driver descarta a conexão travada e abre outra.',
            prs: [243, 252],
          },
          {
            before: 'Preso',
            beforeText: 'Um pedido USB que nunca foi enviado ficava na lista, e o driver esperava por ele para sempre.',
            now: 'Livre',
            nowText: 'O pedido que falha sai da lista na hora, e o desligamento continua.',
            prs: [241],
          },
          {
            before: 'Sem fim',
            beforeText: 'Ao tirar o fone, o driver esperava todos os programas largarem a placa de som.',
            now: 'Cerca de 1 s',
            nowText: 'O fone sai na hora, e a placa é liberada quando o último programa fechar.',
            prs: [277],
          },
        ],
      },
      moreTitle: 'O que mais importa aqui',
      more: [
        {
          title: 'Trabalho de muita gente',
          text: 'O driver é de dlundqvist. Na 0.6.0, o limite de tempo parado é de RSapeliuk e a opção de desligar a vibração é de joonaskokko.',
        },
        {
          title: 'Manutenção retomada',
          text: 'O projeto tinha um aviso de que estava sem manutenção. Em dezembro, ele voltou a receber versões.',
        },
        {
          title: 'IA com revisão',
          text: 'Uso IA para investigar e escrever. Reviso e testo no aparelho antes de mandar.',
        },
        {
          title: 'Ferramentas',
          text: 'C, módulos do kernel Linux, USB, DKMS e GitHub.',
        },
      ],
      tests: {
        title: 'Testes da versão 0.6.0',
        items: [
          {
            label: 'Adaptador 045e:02fe',
            tested: true,
          },
          {
            label: 'Controle do Xbox One S',
            tested: true,
          },
          {
            label: 'Controle do Series X|S com fone',
            tested: true,
          },
          {
            label: 'Linux 7.2.14, com suspensão completa',
            tested: true,
          },
          {
            label: 'Linux 7.4, em máquina virtual',
            tested: true,
          },
          {
            label: 'Adaptador antigo 045e:02e6',
            tested: false,
          },
        ],
        tested: 'testado',
        notTested: 'não testado de novo',
      },
      mergedTitle: '5 das 28 mudanças',
      release: {
        name: 'xone 0.6.0',
        date: '23 de dezembro de 2026',
        items: [
          'O adaptador sem fio se recupera melhor ao reiniciar e suspender',
          'Controle com a conexão travada volta sem tirar o adaptador',
          'O adaptador dorme quando ninguém está jogando',
          'Compatível com o Linux 7.4, por ProjectSynchro',
        ],
        link: 'Ver a versão',
      },
    },
  },
}
