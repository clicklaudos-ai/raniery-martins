export interface Project {
  title: string;
  description: string;
  images: string[];
  tags: string[];
  liveUrl?: string;
}

export interface Podcast {
  title: string;
  host: string;
  description: string;
  date?: string;
  image: string;
  url: string;
}

export const whatsappUrl =
  "https://api.whatsapp.com/send?phone=5598985564099&text=Ola%20gostaria%20de%20conhecer%20seus%20servi%C3%A7os";

// TODO [FORNECER URL]: perfil do LinkedIn. Enquanto estiver vazio, o link não é exibido.
export const linkedinUrl = "";

export const navLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#projetos", label: "Projetos" },
  { href: "#podcasts", label: "Podcasts" },
  { href: "#contato", label: "Contato" },
];

export const socialLinks = [
  { href: "https://github.com/ranierymartins", label: "GitHub" },
  { href: "https://instagram.com/raniery.martins_", label: "Instagram" },
  { href: linkedinUrl, label: "LinkedIn" },
].filter((link) => link.href !== "");

// TODO [CONFIRMAR]: nome do programa padronizado como "Saudações Podcast".
const podcastHost = "Saudações Podcast";

export const podcasts: Podcast[] = [
  {
    title: "Business e Tecnologia | RA1Z",
    host: podcastHost,
    // TODO [CONFIRMAR descrição]: texto neutro baseado só no título do episódio.
    description: "Conversa sobre negócios e tecnologia.",
    date: "15 de março de 2024",
    image: "/images/podcast1.png",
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
    image: "/images/podcast2.png",
    url: "https://www.youtube.com/watch?v=ke9xqmKSVEs&t=1381s"
  },
  {
    title: "A revolução da IA: soluções e problemáticas",
    host: podcastHost,
    // TODO [CONFIRMAR descrição]: texto neutro baseado só no título do episódio.
    description: "Conversa sobre a revolução da IA, suas soluções e problemáticas.",
    date: "10 de janeiro de 2024",
    image: "/images/podcast3.png",
    url: "https://www.youtube.com/watch?v=gMS4qJ86dJA&t=149s"
  }
];

// TODO [FORNECER]: repositórios reais. Os botões "Ver Código" foram removidos porque
// apontavam para github.com/username/...
export const projects: Project[] = [
  {
    title: "Portais de notícias TV Band Maranhão e Difusora News",
    description: "Portais de notícias da TV Band Maranhão e da Difusora News, com carregamento rápido, layout responsivo e publicação ágil de conteúdo.",
    tags: ["HTML5", "CSS", "JavaScript", "WordPress"],
    liveUrl: "https://difusoranews.com/",
    images: [
      "/images/Bandcelular.png",
      "/images/bandnotebook.png",
      "/images/difusoracelular.png",
      "/images/difusoranotebook.png"
    ]
  },
  {
    title: "SO1L: inteligência artificial nativa da RA1Z",
    description: "IA proprietária da RA1Z para gestão de dados e automação de processos. Atuei na modelagem de linguagem natural, na integração de APIs e na otimização de performance.",
    // TODO [CONFIRMAR]: o texto antigo citava TensorFlow e Node.js, mas as tags mostravam
    // Python, JavaScript e Mistral. O texto deixou de citar tecnologias e as tags foram
    // mantidas; ajustar se a stack real for outra.
    tags: ["Python", "JavaScript", "Mistral"],
    liveUrl: "https://so1l.com",
    images: [
      "/images/so1l.png",
      "/images/so1lcelular.png"
    ]
  },
  {
    title: "Site do ecossistema RA1Z",
    description: "Site de apresentação do ecossistema RA1Z, com o portfólio de produtos e soluções.",
    tags: ["HTML", "Tailwind CSS", "TypeScript", "WordPress"],
    liveUrl: "http://ra1z.org/",
    images: [
      "/images/raiz.png",
      "/images/ra1zcelular.png"
    ]
  }
];
