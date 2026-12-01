/**
 * Conteúdo central do site — edite aqui textos, links e assets.
 * Tudo o que aparece na página sai deste arquivo.
 */

export const site = {
  title: "juliana barbosa — candidatura à vaga de coordenadora de marketing na makai",
  description:
    "juliana barbosa · marketing & community · brand strategy · candidatura à vaga de coordenadora de marketing na makai · rio de janeiro",
  lang: "pt-BR",
};

// link de portfólio guardado para o futuro (hoje não aparece na página)
export const links = {
  portfolio: "https://juliana-barbosa-portfolio.vercel.app",
};

/**
 * Contato — preencha apenas com dados reais.
 * Campos vazios (null) não aparecem na página.
 */
export const contact = {
  email: null, // ex.: "nome@dominio.com"
  linkedin: null, // ex.: "https://www.linkedin.com/in/usuario"
  instagram: null, // ex.: "https://instagram.com/usuario"
  phone: null, // ex.: "+55 21 90000-0000"
  whatsapp: "+55 21 97791-1331",
  // currículo em pdf: coloque o arquivo em /public/ e informe o caminho,
  // ex.: "/curriculo-juliana-barbosa.pdf"
  resume: null,
};

/**
 * Imagem do hero (ficha com retrato, fundo transparente). Para trocar, coloque o
 * arquivo em /public/images/ e atualize src, width, height e alt.
 * Com src null, o hero mostra um monograma provisório.
 * frame: "card" para imagem recortada (fundo transparente, como a ficha);
 *        "print" para foto retangular, que ganha borda de papel de foto impressa.
 * position: enquadramento da foto no modo "print" (object-position), ex.: "50% 30%".
 */
export const photo = {
  src: "/images/juliana-foto.webp",
  width: 900,
  height: 1125,
  frame: "print",
  position: "50% 40%",
  alt: "retrato de juliana barbosa: selfie de cabelo longo loiro escuro e blusa marrom, olhando para a câmera.",
};

export const nav = [
  { label: "repertório", href: "#repertorio" },
  { label: "why me", href: "#por-que-eu" },
  { label: "trajetória", href: "#trajetoria" },
  { label: "estudos", href: "#estudos" },
  { label: "let's talk", href: "#contato" },
];

export const hero = {
  // maiúsculas só no nome do hero, como no pdf de formatação
  firstName: "Juliana",
  lastName: "Barbosa",
  subtitle: ["marketing & community", "brand strategy"],
  rotating: ["conteúdo", "brand strategy", "creative strategy"],
  role: "candidatura à vaga de coordenadora de marketing na makai",
  city: "rio de janeiro",
  intro:
    "hoje eu coordeno conteúdo na bardam media. cuido do calendário de várias marcas ao mesmo tempo, distribuo as demandas e acompanho o que o time entrega. gosto de estar perto da criação e de organizar o trabalho pra que as ideias saiam do papel.",
  cta: { label: "why me ↓", href: "#por-que-eu" },
  label: "main character energy",
  badge: "culture ✦ community ✦ content ✦ ",
};

// faixa de letreiro entre o hero e o repertório
export const work = {
  marquee: ["fashion", "beach", "sports", "lifestyle", "wellness"],
};

export const repertoire = {
  title: [
    { text: "strategy first,", style: "sans" },
    { text: "culture always", style: "accent" },
  ],
  paragraphs: [
    "sou formada em publicidade pela espm-rio e já trabalhei em agência e in-house. passei por social media, campanhas, copy e crm na reserva. gosto de olhar pro que funcionou, entender por quê e usar isso pra decidir o que vem depois.",
    "moda, música e cultura fazem parte do meu dia a dia. é daí que vem meu interesse por brand strategy e community building. eu gosto de reparar em como uma marca fala, onde ela aparece e o que faz as pessoas quererem acompanhar de perto.",
  ],
  tags: [
    "gestão de time criativo",
    "community building",
    "brand & content strategy",
    "trend research",
    "copy com personalidade",
    "data que vira decisão",
    "ai-powered workflow",
  ],
};

export const why = {
  title: "why me",
  titleParts: ["why", "me"], // script + serif
  items: [
    {
      title: "calendário rodando",
      text: "na bardam, eu cuido de várias marcas ao mesmo tempo. organizo o que precisa sair, distribuo as demandas e acompanho as entregas pra manter a voz e o padrão visual de cada uma.",
    },
    {
      title: "briefing que ninguém precisa reler",
      text: "já trabalhei com design, redação, vendas e branding. quando passo um briefing, gosto de deixar claro pra quem é, o que a gente quer dizer e o que precisa aparecer na entrega. se bate uma dúvida no caminho, prefiro resolver junto.",
    },
    {
      title: "por dentro do universo da marca",
      text: "moda e praia já fazem parte do meu repertório. na reserva, conheci um outro lado da moda trabalhando com crm e campanhas pra trazer de volta quem já tinha comprado com a marca. foi ali que comecei a olhar mais de perto pro que faz alguém voltar.",
    },
    {
      title: "ai-powered, human-led",
      text: "uso ia pra organizar ideias, estruturar pautas e montar roteiros. pra essa vaga, usei também pra criar este site. eu escolhi o que queria contar sobre mim, escrevi do meu jeito e usei a ia pra transformar isso numa apresentação navegável.",
    },
  ],
};

export const experience = {
  title: "trajetória",
  titleParts: ["trajetória"],
  items: [
    {
      company: "bardam media",
      role: "coordenadora de conteúdo",
      dates: "ago. 2026–atual",
      current: true,
      text: "organizo calendários de conteúdo, distribuo demandas e acompanho as entregas de várias marcas.",
    },
    {
      company: "agência inovar mídia",
      role: "social media strategist",
      dates: "mar. 2024–jun. 2025",
      text: "trabalhei com estratégia de conteúdo e branding, calendário editorial, briefing pra design e direção criativa de vídeo. acompanhava as métricas pra ajudar a decidir as próximas pautas.",
    },
    {
      company: null,
      role: "freelancer em marketing digital",
      dates: "mai. 2024–jan. 2025",
      text: "trabalhei com campanhas, benchmarking e relatórios de kpi.",
    },
    {
      company: "reserva, grupo ar&co",
      role: "estagiária de marketing",
      dates: "out. 2022–jul. 2023",
      text: "trabalhei com crm, segmentação e campanhas pra reativar clientes.",
    },
    {
      company: "agência road",
      role: "estagiária de social media",
      dates: "jun.–set. 2022",
      text: "trabalhei com redes sociais, roteiros, storyboards e parcerias com influenciadores.",
    },
    {
      company: "zilah joias & sutilezas",
      role: "estagiária de comunicação",
      dates: "2021",
      text: "apoiei a comunicação da marca nas redes, no site, na newsletter, com press releases e em eventos.",
    },
  ],
};

export const education = {
  title: "o que estudei",
  degree: {
    course: "publicidade e propaganda",
    school: "espm-rio",
    dates: "2020 a 2024",
  },
  courses: [
    { name: "creative director", school: "coolmmerce", dates: "2026" },
    {
      name: "creative matrix, the business of world cup e creative/athletes mindset",
      school: "matrixacademy",
      dates: "2026",
    },
    { name: "mídia híbrido", school: "master globo", dates: "2025" },
    {
      name: "marketing e distribuição digital de música",
      school: "co.liga",
      dates: "2025",
    },
    { name: "start! música e negócios", school: "escola música e negócios", dates: "2024" },
    { name: "copywriting", school: "rock university", dates: "2022" },
    {
      name: "decision making, team management e strategic thinking",
      school: "harvard managementor",
      dates: "2020 a 2022",
    },
    {
      name: "bci leaders program: negócios, empreendedorismo e inovação",
      school: "boston, eua",
      dates: "2018",
    },
  ],
};

export const closing = {
  title: ["let's make it", "iconic!"],
  signature: "juliana barbosa · rio de janeiro",
  // rótulos dos botões; só aparecem com destino real (contato / currículo acima)
  talkLabel: "falar comigo",
  resumeLabel: "baixar currículo",
};

/**
 * objetos 3D (gerados no Higgsfield, fundo transparente) — /public/images/3d
 * são decorativos: alt vazio.
 */
export const art = {
  estrela: "/images/3d/estrela-cromada.webp",
  brilho: "/images/3d/brilho-cromado.webp",
  blob: "/images/3d/blob-cromado.webp",
  celular: "/images/3d/flip-phone.webp",
  estrelaPreta: "/images/3d/estrela-preta.webp",
};
