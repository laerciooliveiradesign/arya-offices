// Modelos de locação do Arya: alimenta a visão geral (/locacoes), as landing pages de cada
// modelo (/locacoes/<pagina>), o menu em cascata e o formulário de contato.
//
// Conteúdo tirado dos modelos de contrato (SUC, Coworking Mensal, Coworking Diária e
// Sala de Reunião/Treinamento). As lajes por m² seguem o texto que o site já tinha.
// Sem preços até o Laércio aprovar.

export type Pergunta = { p: string; r: string };
export type Lista = { titulo: string; itens: string[] };
/** label = legenda; alt = descrição para leitores de tela e Google; vertical = foto em pé */
export type Foto = { name: string; label: string; alt?: string; vertical?: boolean };

export type Modelo = {
  /** usado em /contato?modelo=... e como âncora na visão geral */
  slug: string;
  /** endereço da landing page */
  path: string;
  nome: string;
  rotulo: string;
  info: string;
  seoTitle: string;
  seoDesc: string;
  h1: string;
  lead: string;
  /** título da seção de detalhes na landing page */
  detalheTitulo: string;
  resumo: string;
  destaques: string[];
  heroFoto: Foto;
  capa: Foto;
  listas: Lista[];
  condicoes: string[];
  nota?: string;
  fotos: Foto[];
  cta: string;
  faq: Pergunta[];
};

/** rótulo curto de cada modelo (topo das páginas, visão geral e menu) */
export const rotuloCurto = (m: Modelo) => (['plug-play', 'por-m2'].includes(m.slug) ? m.rotulo : m.info);

export const endereco =
  'Rua da Carioca, 3.000 (Rua 02, nº 60), Loteamento Fechado Polo Tecnológico, Bairro Gávea, Uberlândia/MG, CEP 38.411-876';

export const modelos: Modelo[] = [
  {
    slug: 'plug-play',
    path: '/locacoes/salas-corporativas',
    nome: 'Salas corporativas prontas',
    rotulo: 'Plug & Play',
    info: 'Pronto para operar',
    seoTitle: 'Salas corporativas prontas em Uberlândia | Arya Offices',
    seoDesc:
      'Sala corporativa pronta para alugar em Uberlândia, mobiliada e com condomínio, IPTU, água, energia e internet inclusos, no Polo Tecnológico Sul.',
    h1: 'Salas corporativas prontas em Uberlândia',
    lead:
      'Sala privativa entregue pronta para uso como escritório ou sala de reuniões. A empresa entra e começa a trabalhar, sem obra e sem se preocupar com infraestrutura.',
    detalheTitulo: 'Sala pronta, com as contas do prédio inclusas',
    resumo:
      'Sala privativa pronta e mobiliada, com condomínio, IPTU, água, energia e internet inclusos no aluguel.',
    destaques: ['Mobiliada, com ar-condicionado', 'Contas do prédio inclusas', 'Prazo indeterminado'],
    heroFoto: { name: 'plug-play-home', label: 'Salas privativas do Arya Offices' },
    capa: { name: 'plug-play-home', label: 'Salas privativas' },
    listas: [
      {
        titulo: 'A sala é entregue com',
        itens: [
          'Paredes de drywall e vidro',
          'Piso porcelanato e pintura nova',
          'Iluminação e ar-condicionado',
          'Entrada com controle de acesso',
          'Mesas e cadeiras',
        ],
      },
      {
        titulo: 'Incluso no aluguel',
        itens: [
          'Condomínio e IPTU',
          'Água e energia',
          'Internet Wi‑Fi compartilhada',
          'Limpeza das áreas comuns',
          'Manutenção dos itens entregues',
        ],
      },
    ],
    condicoes: ['Prazo indeterminado', 'Vencimento todo dia 5', 'Reajuste anual pelo IPCA', 'Pavimentos 1 e 2'],
    nota:
      'Uso como escritório ou sala de reuniões, sem varejo ou atendimento frequente ao público. Não inclui vaga de garagem nem depósito.',
    fotos: [
      { name: 'estacoes-de-trabalho', label: 'Sala mobiliada', alt: 'Sala corporativa mobiliada, com mesa longa, cadeiras e divisórias de vidro' },
      { name: 'vista-externa', label: 'Vista externa' },
      { name: 'lobby-corporativo', label: 'Estações de trabalho', alt: 'Corredor com salas de vidro e estações de trabalho dos dois lados' },
    ],
    cta: 'Quero uma sala pronta',
    faq: [
      {
        p: 'O que vem na sala?',
        r: 'A sala é entregue com paredes de drywall e vidro, piso porcelanato, iluminação, ar-condicionado, entrada com controle de acesso, mesas, cadeiras e pintura nova.',
      },
      {
        p: 'O que está incluso no aluguel?',
        r: 'Condomínio, IPTU, água, energia, internet Wi‑Fi compartilhada, limpeza das áreas comuns e manutenção dos itens entregues.',
      },
      {
        p: 'Como é o contrato?',
        r: 'O prazo é indeterminado, com vencimento todo dia 5 e reajuste anual pelo IPCA.',
      },
      {
        p: 'Posso atender clientes na sala?',
        r: 'A sala é para uso como escritório ou sala de reuniões. Não é permitido varejo nem atendimento frequente ao público.',
      },
      {
        p: 'A locação inclui vaga de garagem?',
        r: 'Não. A sala corporativa pronta não inclui vaga de garagem nem depósito.',
      },
    ],
  },
  {
    slug: 'por-m2',
    path: '/locacoes/lajes-corporativas',
    nome: 'Lajes corporativas',
    rotulo: 'Por m²',
    info: 'Sob medida',
    seoTitle: 'Lajes corporativas por m² em Uberlândia | Arya Offices',
    seoDesc:
      'Lajes corporativas por m², entregues sem acabamento para personalizar, no Polo Tecnológico Sul de Uberlândia. Para empresas de base tecnológica.',
    h1: 'Lajes corporativas por\u00a0m² em Uberlândia',
    lead:
      'Locação tradicional de lajes corporativas por m². Espaços sem acabamento, para que cada empresa personalize de acordo com sua cultura, identidade visual e necessidades.',
    detalheTitulo: 'Um espaço para montar do seu jeito',
    resumo:
      'Laje corporativa entregue sem acabamento, para a empresa montar o espaço com a sua cultura e identidade visual.',
    destaques: ['Entrega sem acabamento', 'Personalização total', 'Pavimentos 3, 4 e 5'],
    heroFoto: { name: 'm2-home', label: 'Laje corporativa do Arya Offices' },
    capa: { name: 'm2-home', label: 'Planta ampla' },
    listas: [
      {
        titulo: 'Como funciona',
        itens: [
          'Lajes corporativas tradicionais, locadas por m²',
          'Espaços entregues sem acabamento',
          'Personalização total, com a cultura e a identidade visual da empresa',
          'Projeto de acordo com as necessidades de cada operação',
        ],
      },
    ],
    condicoes: ['Pavimentos 3, 4 e 5'],
    fotos: [
      { name: 'm2-home', label: 'Planta ampla', alt: 'Laje corporativa ampla e sem divisórias, entregue sem acabamento' },
      { name: 'laje-vista', label: 'Vista da laje', alt: 'Laje corporativa vazia, com janelas em dois lados e vista para a cidade', vertical: true },
      { name: 'laje-elevadores', label: 'Acesso pelos elevadores', alt: 'Laje corporativa no 5º andar, com dois elevadores e teto de concreto aparente' },
    ],
    cta: 'Quero uma laje por m²',
    faq: [
      {
        p: 'Como a laje é entregue?',
        r: 'Sem acabamento, para que a empresa personalize o espaço de acordo com a sua cultura, identidade visual e necessidades.',
      },
      {
        p: 'Em quais andares ficam as lajes?',
        r: 'As lajes corporativas ficam nos pavimentos 3, 4 e 5.',
      },
      {
        p: 'Qual a diferença para a sala corporativa pronta?',
        r: 'A sala corporativa pronta (Plug & Play) é entregue mobiliada e com as contas do prédio inclusas, para começar a trabalhar na hora. A laje é entregue sem acabamento, para a empresa montar o espaço do seu jeito.',
      },
    ],
  },
  {
    slug: 'coworking',
    path: '/locacoes/coworking',
    nome: 'Coworking',
    rotulo: 'Coworking',
    info: 'Mensal ou diária',
    seoTitle: 'Coworking em Uberlândia no Polo Tecnológico | Arya Offices',
    seoDesc:
      'Coworking no Polo Tecnológico Sul de Uberlândia: posições rotativas por mês ou por diária, com Wi‑Fi, climatização e áreas de convivência.',
    h1: 'Coworking no Polo Tecnológico de Uberlândia',
    lead:
      'Posições de trabalho rotativas em área compartilhada, sem posição fixa. Contrate por mês ou por diária e trabalhe ao lado de empresas de tecnologia.',
    detalheTitulo: 'Trabalhe no Polo Tecnológico, sem posição fixa',
    resumo:
      'Posições rotativas em área compartilhada, contratadas por mês ou por diária, com Wi‑Fi e áreas de convivência.',
    destaques: ['Mensal ou diária', 'Wi‑Fi e climatização', 'Áreas de convivência'],
    heroFoto: { name: 'estacoes-de-trabalho', label: 'Estações de trabalho do Arya Offices' },
    capa: { name: 'estacoes-de-trabalho', label: 'Estações de trabalho' },
    listas: [
      {
        titulo: 'Cada posição tem',
        itens: ['Mesa e cadeira', 'Tomadas e climatização', 'Wi‑Fi compartilhado', 'Acesso às áreas de convivência'],
      },
      {
        titulo: 'Duas formas de contratar',
        itens: [
          'Mensal: prazo indeterminado, com aviso prévio de 30 dias. Inclui condomínio, IPTU, água, energia, Wi‑Fi, recepção e limpeza das áreas comuns',
          'Diária: das 8h às 18h, em dias úteis, com pagamento antecipado',
        ],
      },
    ],
    condicoes: ['Sem posição fixa', 'Acesso com cadastro e biometria', 'Salas de reunião reservadas à parte'],
    nota: 'Não inclui vaga de garagem, armário nem endereço fiscal.',
    fotos: [
      { name: 'areas-compartilhadas', label: 'Áreas compartilhadas' },
      { name: 'sala-de-descanso', label: 'Sala de descanso' },
      { name: 'areas-de-conveniencia', label: 'Áreas de convivência' },
    ],
    cta: 'Quero conhecer o coworking',
    faq: [
      {
        p: 'A posição de trabalho é fixa?',
        r: 'Não. No coworking as posições são rotativas, em área compartilhada.',
      },
      {
        p: 'Qual a diferença entre o plano mensal e a diária?',
        r: 'O mensal tem prazo indeterminado, com aviso prévio de 30 dias, e inclui condomínio, IPTU, água, energia, Wi‑Fi, recepção e limpeza das áreas comuns. A diária vale das 8h às 18h, em dias úteis, com pagamento antecipado.',
      },
      {
        p: 'Como é o acesso ao prédio?',
        r: 'Por cadastro com foto e biometria, feito na recepção.',
      },
      {
        p: 'Posso usar sala de reunião?',
        r: 'Sim. Salas de reunião e cabines acústicas podem ser reservadas à parte, com tarifa de cliente residente.',
      },
      {
        p: 'O coworking inclui vaga de garagem ou endereço fiscal?',
        r: 'Não. O coworking não inclui vaga de garagem, armário nem endereço fiscal.',
      },
    ],
  },
  {
    slug: 'sala-de-reuniao',
    path: '/locacoes/sala-de-reuniao',
    nome: 'Sala de reunião e treinamento',
    rotulo: 'Sala de reunião',
    info: 'Por data e horário',
    seoTitle: 'Sala de reunião e treinamento em Uberlândia | Arya Offices',
    seoDesc:
      'Alugue sala de reunião ou de treinamento por data e horário no Polo Tecnológico Sul de Uberlândia, com TV, Wi‑Fi e climatização.',
    h1: 'Sala de reunião e treinamento em Uberlândia',
    lead:
      'Para reuniões, treinamentos e workshops, ou para reunir a equipe num dia de alinhamento ou imersão. Você reserva a data e o horário de que precisa.',
    detalheTitulo: 'Reserve a data e o horário de que precisa',
    resumo:
      'Sala reservada por data e horário para reuniões, treinamentos, workshops e dias de imersão da equipe.',
    destaques: ['Reserva por data e horário', 'TV, Wi‑Fi e climatização', 'Cancelamento livre com 48h'],
    heroFoto: { name: 'salas-de-reunioes', label: 'Sala de reuniões do Arya Offices' },
    capa: { name: 'salas-de-reunioes', label: 'Sala de reuniões' },
    listas: [
      {
        titulo: 'A sala tem',
        itens: [
          'Mobiliário e climatização',
          'Wi‑Fi e TV',
          'Quadro branco em algumas salas',
          'Coffee break externo, com alinhamento prévio',
        ],
      },
      {
        titulo: 'Como reservar',
        itens: [
          'Sinal de 50% na reserva e saldo até 48h antes',
          'Com menos de 48h, pagamento integral no ato',
          'Cancelamento sem custo com mais de 48h de antecedência',
        ],
      },
    ],
    condicoes: ['Sala liberada 15 minutos antes', 'Tolerância de 15 minutos no fim'],
    nota:
      'Os participantes fazem cadastro: a lista é enviada com 24h de antecedência e a entrada é por reconhecimento facial na recepção.',
    fotos: [
      { name: 'experiencia', label: 'Sala de reunião' },
      { name: 'sala-de-treinamento', label: 'Sala de treinamento', alt: 'Sala de treinamento com mesa longa, cadeiras dos dois lados e projetor no teto' },
    ],
    cta: 'Quero reservar uma sala',
    faq: [
      {
        p: 'Como faço a reserva?',
        r: 'Você escolhe a data e o horário. A reserva é confirmada com sinal de 50%, e o saldo é pago até 48 horas antes. Para reservas com menos de 48 horas, o pagamento é integral no ato.',
      },
      {
        p: 'Posso cancelar?',
        r: 'Sim. O cancelamento é livre com mais de 48 horas de antecedência.',
      },
      {
        p: 'Com quanto tempo de antecedência a sala fica liberada?',
        r: 'A sala é liberada 15 minutos antes do horário reservado, com tolerância de 15 minutos no fim.',
      },
      {
        p: 'Posso levar coffee break?',
        r: 'Sim. Coffee break externo é permitido, com alinhamento prévio.',
      },
      {
        p: 'Como os participantes entram no prédio?',
        r: 'A lista de participantes é enviada com 24 horas de antecedência, e a entrada é por reconhecimento facial na recepção.',
      },
    ],
  },
];

export const criterios = [
  '51% do faturamento em atividades (CNAEs) de tecnologia ou inovação',
  '40% da equipe com formação em tecnologia ou inovação',
  'Entrega de soluções tecnológicas',
  'Laboratório de pesquisa, desenvolvimento e inovação (PD&I)',
  'Ser startup, nos termos da Lei Complementar nº 182/2021',
];

export const faqGeral: Pergunta[] = [
  {
    p: 'Quem pode alugar um espaço no Arya Offices?',
    r: 'O Arya é exclusivo para empresas de base tecnológica, conforme o Edital de Concorrência Pública nº 270/2022 e o Decreto Municipal nº 19.631/2022. A empresa precisa atender a pelo menos dois critérios: 51% do faturamento em atividades de tecnologia ou inovação, 40% da equipe com formação nessas áreas, entrega de soluções tecnológicas, laboratório de PD&I ou ser startup (Lei Complementar nº 182/2021).',
  },
  {
    p: 'Qual a diferença entre sala corporativa pronta, laje por m² e coworking?',
    r: 'A sala corporativa pronta (Plug & Play) é uma sala privativa entregue mobiliada, com condomínio, IPTU, água, energia e internet inclusos. A laje por m² é entregue sem acabamento, para a empresa montar o espaço do seu jeito. No coworking, você usa posições rotativas numa área compartilhada, por mês ou por diária, sem posição fixa.',
  },
  {
    p: 'O que está incluso no aluguel?',
    r: 'Na sala corporativa pronta: condomínio, IPTU, água, energia, internet Wi‑Fi compartilhada, limpeza das áreas comuns e manutenção dos itens entregues. No coworking mensal: condomínio, IPTU, água, energia, Wi‑Fi, recepção e limpeza das áreas comuns. Vaga de garagem não está inclusa.',
  },
  {
    p: 'Como funciona o aluguel da sala de reunião e treinamento?',
    r: 'A sala é reservada por data e horário, com sinal de 50% e saldo até 48 horas antes; com menos de 48 horas, o pagamento é integral no ato. O cancelamento é livre com mais de 48 horas de antecedência.',
  },
  {
    p: 'Posso usar o endereço do Arya como endereço fiscal?',
    r: 'Não. O endereço do Arya não pode ser usado como endereço fiscal, salvo contratação específica.',
  },
  {
    p: 'Onde fica o Arya Offices?',
    r: `No Polo Tecnológico Sul de Uberlândia: ${endereco}.`,
  },
];

export const comparativo = [
  { rotulo: 'Espaço', valores: ['Sala privativa', 'Laje corporativa', 'Posição rotativa em área compartilhada', 'Sala reservada por data e horário'] },
  { rotulo: 'Entrega', valores: ['Pronta e mobiliada', 'Sem acabamento, para personalizar', 'Pronta, com mesa e cadeira', 'Mobiliada, com TV e Wi‑Fi'] },
  { rotulo: 'Contratação', valores: ['Mensal, prazo indeterminado', 'Sob consulta', 'Mensal ou diária', 'Por reserva'] },
  { rotulo: 'Ideal para', valores: ['Começar rápido, sem obra', 'Quem quer personalizar o espaço', 'Quem não precisa de posição fixa', 'Reuniões, treinamentos e imersões'] },
];

export const faqSchema = (faq: Pergunta[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({
    '@type': 'Question',
    name: f.p,
    acceptedAnswer: { '@type': 'Answer', text: f.r },
  })),
});
