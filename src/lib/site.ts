// Dados do site. WhatsApp, e-mail, redes sociais e endereço são demonstrativos.
export const site = {
  name: "Prisma Aulas",
  teacher: "Henrique Valença",
  tagline: "Aulas de matemática, física e acompanhamento escolar",
  whatsappNumber: "5534900000000",
  whatsappLabel: "(34) 90000-0000",
  email: "contato@prismaaulas.com.br",
  address: "UFU - Campus Santa Mônica, Av. João Naves de Ávila, 2121, Uberlândia - MG",
  mapQuery: "UFU Campus Santa Mônica, Uberlândia - MG",
  instagram: "https://www.instagram.com/",
  youtube: "https://www.youtube.com/",
} as const;

export const whatsappUrl = "https://web.whatsapp.com/";

export const navItems = [
  { to: "/", label: "Início" },
  { to: "/trabalho", label: "Trabalho" },
  { to: "/blog", label: "Blog" },
  { to: "/agendamento", label: "Agendamento e contato" },
] as const;

export const services = [
  {
    title: "Matemática",
    text: "Do ensino fundamental ao pré-vestibular: base sólida, resolução de problemas e raciocínio passo a passo.",
    topics: ["Álgebra e funções", "Geometria", "Trigonometria"],
  },
  {
    title: "Física",
    text: "Conceito antes da fórmula. Cada conteúdo ganha exemplos do dia a dia e muita prática guiada.",
    topics: ["Mecânica", "Eletricidade", "Ondas e óptica"],
  },
  {
    title: "Acompanhamento escolar",
    text: "Rotina de estudos, revisão para provas e apoio nas tarefas, em contato com o que a escola está cobrando.",
    topics: ["Plano de estudos", "Revisão para provas", "Retorno para a família"],
  },
] as const;

export const counters = [
  { value: 320, prefix: "+", suffix: "", label: "alunos atendidos" },
  { value: 8, prefix: "", suffix: " anos", label: "ensinando exatas" },
  { value: 4500, prefix: "+", suffix: "", label: "aulas dadas" },
  { value: 94, prefix: "", suffix: "%", label: "melhoraram a nota" },
] as const;

export const mvv = [
  {
    title: "Missão",
    text: "Fazer cada aluno entender de verdade matemática e física, com paciência, método e confiança.",
  },
  {
    title: "Visão",
    text: "Ser a referência em aulas de exatas para quem quer aprender sem medo de errar.",
  },
  {
    title: "Valores",
    text: "Clareza, respeito ao ritmo de cada um, compromisso com resultado e gosto por ensinar.",
  },
] as const;

export const testimonials = [
  {
    name: "Camila S.",
    role: "Aluna do 2º ano do ensino médio",
    text: "Eu travava em toda prova de física. Com o Henrique entendi o porquê das fórmulas e parei de decorar.",
  },
  {
    name: "Rafael T.",
    role: "Aluno do 9º ano",
    text: "As aulas são diretas e ele explica quantas vezes precisar. Matemática deixou de ser a matéria que eu evitava.",
  },
  {
    name: "Cláudia M.",
    role: "Mãe do Pedro, 1º ano",
    text: "O acompanhamento organizou a rotina do meu filho. Hoje ele estuda sozinho e chega tranquilo nas provas.",
  },
  {
    name: "Lucas A.",
    role: "Pré-vestibulando",
    text: "Revisamos toda a base de exatas em poucos meses. Cheguei no vestibular sabendo por onde começar cada questão.",
  },
] as const;

export const faqs = [
  {
    q: "Como funciona a aula experimental?",
    a: "É um primeiro encontro para conhecer o aluno, entender as dificuldades e mostrar o método. Você escolhe um horário na página de agendamento e o Henrique confirma por e-mail.",
  },
  {
    q: "As aulas são online ou presenciais?",
    a: "As aulas online acontecem por videochamada, direto do estúdio. Para atendimento presencial, envie uma mensagem para combinar.",
  },
  {
    q: "Para quais séries são as aulas?",
    a: "Ensino fundamental II, ensino médio e pré-vestibular, em matemática e física, além do acompanhamento escolar.",
  },
  {
    q: "Como funciona o aluguel de livros?",
    a: "Você escolhe o livro na página de agendamento e envia o pedido. A disponibilidade é confirmada por e-mail.",
  },
  {
    q: "Onde vejo minhas aulas e livros?",
    a: "Na área do aluno. Entre com o mesmo e-mail usado nos pedidos para ver as aulas agendadas e os livros alugados.",
  },
] as const;

export const cases = [
  {
    name: "Camila",
    grade: "2º ano do ensino médio",
    subject: "Física",
    before: "4,5",
    after: "8,7",
    story: "Chegou com dificuldade em cinemática. Reconstruímos a base e treinamos interpretação de enunciados toda semana.",
  },
  {
    name: "Rafael",
    grade: "9º ano",
    subject: "Matemática",
    before: "5,0",
    after: "9,0",
    story: "Equações e geometria deixaram de ser um bloqueio depois de um plano de estudos curto e constante.",
  },
  {
    name: "Pedro",
    grade: "1º ano do ensino médio",
    subject: "Acompanhamento escolar",
    before: "Recuperação",
    after: "Aprovado direto",
    story: "Organizamos a rotina, as revisões antes das provas e o contato com a família a cada mês.",
  },
  {
    name: "Lucas",
    grade: "Pré-vestibular",
    subject: "Matemática e física",
    before: "38%",
    after: "81%",
    story: "Percentual de acertos nos simulados de exatas, depois de um semestre de revisão por temas.",
  },
] as const;

export const method = [
  { title: "Diagnóstico", text: "Na aula experimental mapeamos o que o aluno já sabe e onde estão as lacunas." },
  { title: "Plano sob medida", text: "Cada aluno recebe uma sequência de conteúdos alinhada ao calendário da escola." },
  { title: "Aula com prática", text: "Explicação curta, muitos exercícios guiados e espaço para todas as dúvidas." },
  { title: "Acompanhamento", text: "Revisões antes das provas e retorno frequente para o aluno e a família." },
] as const;

export const weekSlots = [
  { day: "Segunda", times: ["14:00", "16:00", "19:00"] },
  { day: "Terça", times: ["09:00", "15:00", "20:00"] },
  { day: "Quarta", times: ["14:00", "17:00", "19:00"] },
  { day: "Quinta", times: ["09:00", "16:00", "20:00"] },
  { day: "Sexta", times: ["10:00", "14:00", "18:00"] },
  { day: "Sábado", times: ["09:00", "11:00"] },
] as const;

export const books = [
  { title: "Fundamentos de Matemática Elementar - Vol. 1", author: "Gelson Iezzi e Carlos Murakami", area: "Matemática" },
  { title: "Tópicos de Física - Vol. 1", author: "Helou, Gualter e Newton", area: "Física" },
  { title: "Curso de Física Básica - Mecânica", author: "H. Moysés Nussenzveig", area: "Física" },
  { title: "O Homem que Calculava", author: "Malba Tahan", area: "Leitura" },
  { title: "Matemática: Contexto e Aplicações", author: "Luiz Roberto Dante", area: "Matemática" },
  { title: "Física Conceitual", author: "Paul G. Hewitt", area: "Física" },
] as const;
