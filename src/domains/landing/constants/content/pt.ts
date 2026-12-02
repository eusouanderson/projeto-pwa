import type { LandingContent } from '../../types/content'
import { SECTION_ID } from '../section-ids'

export const contentPt: LandingContent = {
  meta: {
    title: 'Intelligent Web Development — Engenharia do Futuro da Web',
    description:
      'Onde sistemas inteligentes, arquitetura cuidadosa e design excepcional convergem para criar a próxima geração de experiências digitais.',
  },
  ui: {
    skipLink: 'Ir para o conteúdo',
    languageLabel: 'Idioma',
    primaryNav: 'Principal',
    mobileNav: 'Mobile',
    footerNav: 'Rodapé',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    backToTop: 'INTELLIGENT — voltar ao topo',
    scrollHint: 'Rolar para o conteúdo',
    offline: 'Você está offline — exibindo a versão em cache.',
    updateAvailable: 'Uma nova versão está disponível.',
    offlineReady: 'Pronto para funcionar offline.',
    update: 'Atualizar',
    dismiss: 'Fechar',
    copy: 'Copiar',
    copied: 'Copiado',
  },
  palette: {
    trigger: 'Ir para…',
    title: 'Paleta de comandos',
    placeholder: 'Buscar seções ou trocar idioma…',
    empty: 'Nenhum resultado encontrado.',
    navigateHeading: 'Navegar',
    languageHeading: 'Idioma',
  },
  navigation: {
    brand: 'INTELLIGENT',
    links: [
      { sectionId: SECTION_ID.philosophy, label: 'Filosofia' },
      { sectionId: SECTION_ID.capabilities, label: 'Capacidades' },
      { sectionId: SECTION_ID.technology, label: 'Tecnologia' },
      { sectionId: SECTION_ID.process, label: 'Processo' },
      { sectionId: SECTION_ID.faq, label: 'FAQ' },
    ],
    cta: { label: 'Iniciar um Projeto', href: `#${SECTION_ID.process}` },
  },
  hero: {
    eyebrow: 'Intelligent Web Development',
    headlineLead: 'Engenharia do Futuro da',
    headlineAccent: 'Web.',
    description:
      'Onde sistemas inteligentes, arquitetura cuidadosa e design excepcional convergem para criar a próxima geração de experiências digitais.',
    primaryCta: { label: 'Explore Nossa Abordagem', href: `#${SECTION_ID.philosophy}` },
    secondaryCta: { label: 'Descubra a Tecnologia', href: `#${SECTION_ID.technology}` },
    stats: [
      { value: '100', label: 'Metas de performance nível Lighthouse' },
      { value: 'AA', label: 'Acessibilidade como base' },
      { value: '0', label: 'Concessões na qualidade' },
    ],
  },
  philosophy: {
    eyebrow: '01 — Filosofia',
    headlineLead: 'Além do Código.',
    headlineAccent: 'Além da Convenção.',
    statement:
      'Desenvolvimento web inteligente não é sobre adicionar inteligência a um site. É sobre construir sistemas que entendem a intenção, se adaptam ao contexto e permanecem elegantemente simples por baixo.',
    statementCite: 'Nosso manifesto',
    principles: [
      {
        title: 'A arquitetura é a interface',
        description:
          'Cada pixel que o usuário vê é consequência de uma decisão tomada na estrutura por baixo. Projetamos ambos com a mesma obsessão.',
      },
      {
        title: 'Inteligência a serviço da clareza',
        description:
          'A IA só ganha seu lugar quando remove atrito. Nós a integramos onde torna a experiência mais calma, rápida e humana.',
      },
      {
        title: 'Performance é material de design',
        description:
          'A velocidade molda a percepção. Tratamos milissegundos, bytes e quadros como parte do ofício, não como detalhe final.',
      },
      {
        title: 'Precisão acima da decoração',
        description:
          'Nada existe sem propósito. Restrição, ritmo e contenção criam produtos que parecem inevitáveis.',
      },
    ],
  },
  capabilities: {
    heading: {
      eyebrow: '02 — Capacidades',
      lead: 'Feito para o que',
      accent: ' vem a seguir.',
      description:
        'Seis disciplinas, um único padrão de excelência. Cada uma projetada para fortalecer as demais.',
    },
    items: [
      {
        id: 'intelligent-interfaces',
        title: 'Interfaces Inteligentes',
        description:
          'Interfaces que antecipam, se adaptam e respondem — moldadas pelo contexto, e não por fluxos estáticos.',
        icon: 'interface',
        highlights: ['Layouts adaptativos', 'Interações contextuais', 'Linguagem natural'],
      },
      {
        id: 'modern-architecture',
        title: 'Arquitetura Moderna',
        description:
          'Fundações orientadas a domínio e tipadas, com limites claros e crescimento previsível.',
        icon: 'architecture',
        highlights: ['Limites de domínio', 'TypeScript estrito', 'Validação em runtime'],
      },
      {
        id: 'ai-driven-experiences',
        title: 'Experiências com IA',
        description:
          'Integração cuidadosa de inteligência de máquina — personalização, assistência e geração com contenção.',
        icon: 'intelligence',
        highlights: ['Fluxos assistidos', 'Busca semântica', 'Conteúdo generativo'],
      },
      {
        id: 'performance-engineering',
        title: 'Engenharia de Performance',
        description:
          'Rápido por construção: bundles enxutos, cache resiliente e Core Web Vitals medidos.',
        icon: 'performance',
        highlights: ['Core Web Vitals', 'Cache offline-first', 'Bundles enxutos'],
      },
      {
        id: 'design-systems',
        title: 'Design Systems',
        description:
          'Sistemas guiados por tokens que mantêm cada componente coerente, acessível e fácil de evoluir.',
        icon: 'design-system',
        highlights: ['Design tokens', 'Componentes acessíveis', 'Documentação viva'],
      },
      {
        id: 'scalable-applications',
        title: 'Aplicações Escaláveis',
        description:
          'Produtos projetados para crescer em recursos, equipes e tráfego sem perder a forma.',
        icon: 'scale',
        highlights: ['Código modular', 'Pipelines automatizados', 'Observabilidade'],
      },
    ],
  },
  technology: {
    heading: {
      eyebrow: '03 — Tecnologia',
      lead: 'O ecossistema',
      accent: ' por trás do ofício.',
      description:
        'Um ecossistema deliberadamente enxuto e profundamente dominado — cada ferramenta escolhida pelo que torna possível.',
    },
    items: [
      {
        id: 'vue',
        name: 'Vue.js',
        role: 'Base reativa',
        description:
          'Composition API e reatividade granular para interfaces que continuam expressivas conforme crescem.',
        tags: ['Vue 3', 'Composition API', 'Vite'],
      },
      {
        id: 'typescript',
        name: 'TypeScript',
        role: 'Núcleo tipado',
        description:
          'Tipos estritos e schemas em runtime tornam estados impossíveis irrepresentáveis — da API ao pixel.',
        tags: ['Modo estrito', 'Zod', 'vue-tsc'],
      },
      {
        id: 'ai',
        name: 'IA',
        role: 'Inteligência aplicada',
        description:
          'Modelos de linguagem e ferramentas semânticas incorporados onde realmente melhoram os resultados.',
        tags: ['LLMs', 'Embeddings', 'Agentes'],
      },
      {
        id: 'modern-css',
        name: 'CSS Moderno',
        role: 'Estilo expressivo',
        description:
          'Custom properties, container queries e animação nativa entregam profundidade sem custo de runtime.',
        tags: ['Variáveis', 'Container queries', 'Grid'],
      },
      {
        id: 'progressive-web',
        name: 'Web Progressiva',
        role: 'Entrega resiliente',
        description:
          'Experiências instaláveis e offline com service workers e estratégias de cache bem pensadas.',
        tags: ['Service Worker', 'Manifest', 'Offline'],
      },
    ],
  },
  process: {
    heading: {
      eyebrow: '04 — Processo',
      lead: 'Da intenção à',
      accent: ' inteligência.',
      description: 'Um caminho disciplinado, da primeira pergunta à evolução contínua.',
    },
    steps: [
      {
        title: 'Descobrir',
        description:
          'Mapeamos objetivos, restrições e usuários para encontrar a forma do problema real.',
      },
      {
        title: 'Arquitetar',
        description:
          'Domínios, contratos e design tokens são definidos antes de qualquer componente.',
      },
      {
        title: 'Construir',
        description: 'Componentes pequenos e coesos, montados com atenção obsessiva aos detalhes.',
      },
      {
        title: 'Refinar',
        description:
          'Performance, acessibilidade e movimento são medidos, ajustados e verificados.',
      },
      {
        title: 'Evoluir',
        description:
          'Entrega automatizada e observabilidade mantêm o produto melhorando após o lançamento.',
      },
    ],
  },
  faq: {
    heading: {
      eyebrow: '05 — FAQ',
      lead: 'Perguntas,',
      accent: ' respondidas.',
      description: 'Respostas curtas sobre como pensamos e como trabalhamos.',
    },
    items: [
      {
        question: 'O que significa desenvolvimento web "inteligente"?',
        answer:
          'Produtos que se adaptam ao contexto e à intenção — primeiro por meio de arquitetura cuidadosa e, depois, IA aplicada onde realmente ajuda.',
      },
      {
        question: 'Vocês trabalham apenas com Vue.js?',
        answer:
          'Vue e TypeScript são nossa base, mas os princípios — domínios, tokens, validação, performance — valem para qualquer stack moderna.',
      },
      {
        question: 'Meu produto vai funcionar offline?',
        answer:
          'Sim. Construímos Progressive Web Apps com service workers, instalação e estratégias de cache deliberadas.',
      },
      {
        question: 'Como vocês tratam a acessibilidade?',
        answer:
          'Como base, não como recurso: marcação semântica, suporte a teclado, foco visível, contraste e respeito a movimento reduzido desde o primeiro dia.',
      },
    ],
  },
  footer: {
    tagline: 'Sistemas inteligentes. Arquitetura cuidadosa. Design excepcional.',
    legal: '© {year} Intelligent Web Development. Todos os direitos reservados.',
    columns: [
      {
        title: 'Explorar',
        links: [
          { label: 'Filosofia', href: `#${SECTION_ID.philosophy}` },
          { label: 'Capacidades', href: `#${SECTION_ID.capabilities}` },
        ],
      },
      {
        title: 'Construir',
        links: [
          { label: 'Tecnologia', href: `#${SECTION_ID.technology}` },
          { label: 'Processo', href: `#${SECTION_ID.process}` },
          { label: 'FAQ', href: `#${SECTION_ID.faq}` },
        ],
      },
    ],
  },
}
