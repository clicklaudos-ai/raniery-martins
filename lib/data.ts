import type { ResponsiveImageSource } from "@/components/responsive-image";

// Todo o conteúdo editável do site fica neste arquivo.
// Itens que dependem do Raniery estão marcados com TODO [CONFIRMAR] ou TODO [FORNECER].

export interface FocusArea {
  title: string;
  description: string;
  icon: "costs" | "team" | "value" | "backlog";
}

export interface WorkStep {
  title: string;
  description: string;
  icon: "discovery" | "prd" | "validation" | "governance" | "ai";
  highlight?: boolean;
}

export interface Project {
  title: string;
  description: string;
  image?: ResponsiveImageSource;
  // print de tela cru: exibido dentro de uma moldura de navegador
  framed?: boolean;
  tags: string[];
  liveUrl?: string;
}

export interface Podcast {
  title: string;
  host: string;
  description: string;
  date?: string;
  image: ResponsiveImageSource;
  url: string;
}

export const whatsappUrl =
  "https://api.whatsapp.com/send?phone=5598985564099&text=Ola%20gostaria%20de%20conhecer%20seus%20servi%C3%A7os";

// TODO [FORNECER URL]: perfil do LinkedIn. Enquanto estiver vazio, o link não é exibido.
export const linkedinUrl = "";

// TODO [FORNECER e-mail]: endereço de contato. Enquanto estiver vazio, o link não é exibido.
export const contactEmail = "";

export const navLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#atuacao", label: "Atuação" },
  { href: "#como-trabalho", label: "Como trabalho" },
  { href: "#podcasts", label: "Podcasts" },
  { href: "#contato", label: "Contato" },
];

// Opções da seção Contato
export const contactLinks = [
  { href: linkedinUrl, label: "LinkedIn" },
  { href: contactEmail ? `mailto:${contactEmail}` : "", label: "E-mail" },
  { href: whatsappUrl, label: "WhatsApp" },
].filter((link) => link.href !== "");

// Ícones do rodapé
export const socialLinks = [
  { href: "https://github.com/ranierymartins", label: "GitHub" },
  { href: "https://instagram.com/raniery.martins_", label: "Instagram" },
  { href: linkedinUrl, label: "LinkedIn" },
].filter((link) => link.href !== "");

// Visão geral do trabalho atual, sem detalhar projetos, clientes ou números.
export const focusAreas: FocusArea[] = [
  {
    title: "Otimização de custos",
    description: "Revisão dos custos de infraestrutura em cloud junto à diretoria e ao time técnico.",
    icon: "costs"
  },
  {
    title: "Gerenciamento de time",
    description: "Alinhamento de prioridades e acompanhamento do time de desenvolvimento no dia a dia.",
    icon: "team"
  },
  {
    title: "Entregas de valor para os clientes",
    description: "Funcionalidades que resolvem dores reais da operação de clínicas e hospitais.",
    icon: "value"
  },
  {
    title: "Controle de backlog e capacity",
    description: "Backlog priorizado e capacidade do time planejada a cada sprint.",
    icon: "backlog"
  }
];

export const workSteps: WorkStep[] = [
  {
    title: "Discovery antes de escrever",
    description: "Perguntas agrupadas sobre personas, regras e fluxos antes de qualquer artefato.",
    icon: "discovery"
  },
  {
    title: "PRD e User Stories prontas para sprint",
    description: "Narrativa Como/Quero/Para, critérios em Gherkin, regras de negócio, fora de escopo e gaps explícitos.",
    icon: "prd"
  },
  {
    title: "Validação no ambiente",
    description: "Teste das entregas em homologação antes de liberar ao cliente.",
    icon: "validation"
  },
  {
    title: "Governança com a liderança",
    description: "Aprovação formal de escopo pelos responsáveis de cada área.",
    icon: "governance"
  },
  {
    title: "IA no fluxo de produto",
    description: "Uso de agentes de IA para discovery no ambiente, escrita de backlog e PRDs.",
    icon: "ai",
    highlight: true
  }
];

// O primeiro projeto aparece em destaque; os demais, em cards menores lado a lado.
// TODO [FORNECER]: repositórios reais. Os botões "Ver Código" foram removidos porque
// apontavam para github.com/username/...
export const projects: Project[] = [
  {
    title: "Sistema de CSAT/NPS para Sucesso do Cliente",
    description: "Disparo de pesquisas em lote, dashboard de indicadores e análise de comentários por IA.",
    // TODO [FORNECER print]: sem imagem, o card aparece só com texto. Para adicionar, incluir
    // o print em scripts/optimize-images.js e preencher `image` como nos projetos abaixo.
    image: undefined,
    tags: ["Next.js 14", "Supabase", "Vercel"]
  },
  {
    title: "Portais TV Band Maranhão e Difusora News",
    description: "Portais de notícias com carregamento rápido, layout responsivo e publicação ágil de conteúdo.",
    tags: ["HTML5", "CSS", "JavaScript", "WordPress"],
    liveUrl: "https://difusoranews.com/",
    image: {
      src: "/images/opt/difusora",
      width: 960,
      height: 720,
      alt: "Página inicial do portal Difusora News aberta em um notebook sobre uma mesa de escritório"
    }
  },
  {
    title: "SO1L, a IA da RA1Z",
    description: "IA proprietária para gestão de dados e automação de processos. Atuei em linguagem natural, integração de APIs e performance.",
    // TODO [CONFIRMAR]: o texto antigo citava TensorFlow e Node.js, mas as tags mostravam
    // Python, JavaScript e Mistral. O texto deixou de citar tecnologias e as tags foram
    // mantidas; ajustar se a stack real for outra.
    tags: ["Python", "JavaScript", "Mistral"],
    liveUrl: "https://so1l.com",
    framed: true,
    image: {
      src: "/images/opt/so1l",
      width: 960,
      height: 458,
      alt: "Página inicial da SO1L com o título \"A nova IA para: Vendas\" sobre fundo escuro"
    }
  },
  {
    title: "Site do ecossistema RA1Z",
    description: "Site de apresentação do ecossistema RA1Z, com o portfólio de produtos e soluções.",
    tags: ["HTML", "Tailwind CSS", "TypeScript", "WordPress"],
    liveUrl: "http://ra1z.org/",
    framed: true,
    image: {
      src: "/images/opt/ra1z",
      width: 960,
      height: 453,
      alt: "Página inicial do site RA1Z com o título \"Um ecossistema completo de inovação tecnológica\" em tons de roxo"
    }
  }
];

// TODO [CONFIRMAR]: nome do programa padronizado como "Saudações Podcast".
const podcastHost = "Saudações Podcast";

export const podcasts: Podcast[] = [
  {
    title: "Business e Tecnologia | RA1Z",
    host: podcastHost,
    // TODO [CONFIRMAR descrição]: texto neutro baseado só no título do episódio.
    description: "Conversa sobre negócios e tecnologia.",
    date: "15 de março de 2024",
    image: { src: "/images/opt/podcast1", width: 960, height: 533, alt: "" },
    url: "https://www.youtube.com/watch?v=ykMN5I_4qm0&t=873s"
  },
  {
    title: "DeepSeek: a nova promessa do mercado? | RA1Z - Série",
    host: podcastHost,
    // TODO [CONFIRMAR descrição]: texto neutro baseado só no título do episódio.
    description: "Conversa sobre o DeepSeek e o que ele representa para o mercado.",
    // TODO [CONFIRMAR data]: a data original era "28 de fevereiro de 2024", mas o tema
    // só ganhou destaque em 2025. A data fica oculta até ser confirmada.
    date: undefined,
    image: { src: "/images/opt/podcast2", width: 960, height: 533, alt: "" },
    url: "https://www.youtube.com/watch?v=ke9xqmKSVEs&t=1381s"
  },
  {
    title: "A revolução da IA: soluções e problemáticas",
    host: podcastHost,
    // TODO [CONFIRMAR descrição]: texto neutro baseado só no título do episódio.
    description: "Conversa sobre a revolução da IA, suas soluções e problemáticas.",
    date: "10 de janeiro de 2024",
    image: { src: "/images/opt/podcast3", width: 960, height: 471, alt: "" },
    url: "https://www.youtube.com/watch?v=gMS4qJ86dJA&t=149s"
  }
];
