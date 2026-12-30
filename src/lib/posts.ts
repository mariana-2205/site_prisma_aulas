export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // AAAA-MM-DD
  readingMinutes: number;
  cover: string;
  coverAlt: string;
  body: { heading?: string; text: string }[];
};

export const posts: Post[] = [
  {
    slug: "como-estudar-matematica-sem-decorar",
    title: "Como estudar matemática sem decorar fórmulas",
    excerpt: "Entender de onde vem cada fórmula economiza tempo e evita o branco na hora da prova.",
    date: "2026-12-14",
    readingMinutes: 4,
    cover: "/images/caderno-algebra.webp",
    coverAlt: "Calculadora e caneta sobre folha quadriculada de caderno com anotações",
    body: [
      { text: "Decorar funciona até a prova mudar o enunciado. Quando o aluno entende a ideia por trás da fórmula, ele consegue reconstruí-la e aplicá-la em situações novas." },
      { heading: "Comece pelo problema", text: "Antes de olhar a fórmula, tente resolver um caso simples com números pequenos. A regra aparece como um atalho para algo que você já fez à mão." },
      { heading: "Explique em voz alta", text: "Se você consegue explicar um passo para outra pessoa, você entendeu. Se travar, encontrou exatamente o ponto que precisa revisar." },
      { heading: "Pratique em blocos curtos", text: "Vinte minutos por dia rendem mais do que três horas na véspera. A repetição espaçada fixa o raciocínio, não só o resultado." },
    ],
  },
  {
    slug: "por-que-a-luz-se-divide-no-prisma",
    title: "Por que a luz se divide ao passar por um prisma?",
    excerpt: "A refração explica o arco-íris, as lentes dos óculos e o nome da nossa escola.",
    date: "2026-11-23",
    readingMinutes: 5,
    cover: "/images/prisma-luz.webp",
    coverAlt: "Espectro de cores do arco-íris projetado pela dispersão da luz",
    body: [
      { text: "A luz branca é a mistura de várias cores. Quando ela muda de meio, do ar para o vidro, por exemplo, sua velocidade muda e o feixe desvia. Esse desvio é a refração." },
      { heading: "Cada cor desvia um pouco diferente", text: "O vidro desvia mais o violeta do que o vermelho. Como o prisma tem faces inclinadas, a diferença se acumula e as cores saem separadas." },
      { heading: "Onde isso aparece na prova", text: "Lei de Snell, índice de refração e dispersão são temas frequentes. Desenhar o caminho do raio antes de calcular costuma resolver metade da questão." },
    ],
  },
  {
    slug: "rotina-de-estudos-que-funciona",
    title: "Uma rotina de estudos que cabe na semana",
    excerpt: "Um plano simples para organizar tarefas, revisões e descanso sem sobrecarregar.",
    date: "2026-11-02",
    readingMinutes: 3,
    cover: "/images/agenda-mensal.webp",
    coverAlt: "Agenda mensal aberta sobre a mesa",
    body: [
      { text: "Rotina boa é a que o aluno consegue manter. Vale mais um plano modesto cumprido do que uma agenda perfeita abandonada na segunda semana." },
      { heading: "Três blocos por dia", text: "Tarefa da escola, revisão do que foi visto na aula e um pouco de exercícios da matéria mais difícil. Cada bloco com início e fim definidos." },
      { heading: "Revisão semanal", text: "Reserve um horário fixo para refazer os exercícios que deram errado. É ali que o aprendizado acontece." },
    ],
  },
  {
    slug: "aula-online-rende",
    title: "Aula online rende? O que faz diferença",
    excerpt: "Câmera, quadro e participação: o que observar para a aula a distância funcionar.",
    date: "2026-10-12",
    readingMinutes: 4,
    cover: "/images/fones-notebook.jpg",
    coverAlt: "Notebook aberto sobre mesa de madeira ao lado de fones de ouvido e caderno de anotações",
    body: [
      { text: "A aula online funciona quando o aluno participa. O formato exige um bom quadro, material organizado e pausas para o aluno resolver junto." },
      { heading: "Ambiente preparado", text: "Mesa livre, caderno aberto e celular longe. Pequenos ajustes mudam a atenção durante a aula." },
      { heading: "Resolver, não só assistir", text: "Em cada encontro o aluno resolve exercícios compartilhando a tela ou a folha. O professor acompanha o raciocínio em tempo real." },
      { heading: "Material depois da aula", text: "As anotações do quadro ficam com o aluno para a revisão da semana." },
    ],
  },
];

const monthFormatter = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric", timeZone: "UTC" });
const dateFormatter = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function formatPostDate(date: string) {
  return dateFormatter.format(new Date(`${date}T12:00:00Z`));
}

/** Chave do período (AAAA-MM), usada como categoria por tempo de publicação. */
export function periodKey(date: string) {
  return date.slice(0, 7);
}

export function periodLabel(key: string) {
  const label = monthFormatter.format(new Date(`${key}-15T12:00:00Z`));
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export function postPeriods() {
  return [...new Set(posts.map((p) => periodKey(p.date)))].sort().reverse();
}

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
