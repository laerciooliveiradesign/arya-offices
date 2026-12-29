// Empresas que ocupam o Arya Offices (página /empresas).
//
// Para incluir ou atualizar uma empresa:
//  - logo: arquivo em public/assets/empresas/{slug}.webp (versão clara/branca, fundo transparente),
//    com largura e altura reais do arquivo em logoW/logoH (servem para equilibrar o tamanho visual).
//    Sem logo, a página mostra o nome da empresa no lugar.
//  - site: endereço completo (https://...). Sem site, o link não aparece.
//  - resumo: o que a empresa faz, em 1 ou 2 frases. Sem resumo, o card mostra só a marca.

export type Segmento = {
  id: string;
  titulo: string;
  descricao: string;
};

export type Empresa = {
  nome: string;
  slug: string;
  segmento: Segmento['id'];
  resumo?: string;
  site?: string;
  logo?: { w: number; h: number };
  selo?: string;
};

export const segmentos: Segmento[] = [
  {
    id: 'ia-dados',
    titulo: 'Inteligência artificial e dados',
    descricao: 'Plataformas de IA, automação e análise que transformam dados em decisão.',
  },
  {
    id: 'gestao',
    titulo: 'Gestão, ERP e consultoria',
    descricao: 'Sistemas de gestão, consultoria e serviços que organizam e fazem a empresa crescer.',
  },
  {
    id: 'vendas',
    titulo: 'Vendas, e‑commerce e marketing',
    descricao: 'Tecnologia para vender mais: no digital, no B2B, para o governo e por meio de conteúdo.',
  },
  {
    id: 'servicos',
    titulo: 'Tecnologia, energia e agro',
    descricao: 'Hub de inovação, meios de pagamento, videoconferência, energia solar e tecnologia para o campo.',
  },
];

export const empresas: Empresa[] = [
  // ── Inteligência artificial e dados
  {
    nome: 'ATOM | Group Global',
    slug: 'atom',
    segmento: 'ia-dados',
    resumo:
      'Plataforma que une inteligência artificial e automação para empresas de serviço em campo: planeja rotas, acompanha a operação em tempo real, organiza estoques e atende clientes.',
    logo: { w: 559, h: 220 },
  },
  {
    nome: 'Mitra',
    slug: 'mitra',
    segmento: 'ia-dados',
    resumo:
      'Plataforma de IA corporativa: conecta ERP, CRM e dados, cria aplicações sob medida e agentes que executam processos.',
    site: 'https://mitralab.io',
    logo: { w: 640, h: 185 },
    selo: 'No Arya enquanto conclui a sede própria',
  },
  {
    nome: 'PowerOfData',
    slug: 'powerofdata',
    segmento: 'ia-dados',
    resumo:
      'Dados e IA para bancos, fintechs, varejo, indústria e agro: engenharia de dados, motor de decisão e agentes de vendas. A unidade de Uberlândia fica no Arya; a matriz, em Alphaville.',
    site: 'https://powerofdata.ai',
    logo: { w: 640, h: 84 },
    selo: 'Primeira empresa do Arya',
  },
  {
    nome: 'Xtrategie',
    slug: 'xtrategie',
    segmento: 'ia-dados',
    resumo:
      'Software para vendas e relacionamento com o cliente: inteligência de mercado, incentivo de vendas para empresas como Algar e Grupo Martins e o app XBusiness.',
    site: 'https://xtrategie.com.br',
    logo: { w: 640, h: 120 },
  },

  // ── Gestão, ERP e consultoria
  {
    nome: 'Alianzo',
    slug: 'alianzo',
    segmento: 'gestao',
    resumo:
      'Gestão para médias e grandes empresas: auditoria, BPO contábil, planejamento tributário e fusões e aquisições. Sede em Goiânia, com unidade nova no Triângulo Mineiro.',
    site: 'https://alianzo.com.br',
    logo: { w: 640, h: 128 },
  },
  {
    nome: 'L&P Gestão de Negócios',
    slug: 'lp-gestao',
    segmento: 'gestao',
    resumo: 'Serviços de escritório e apoio administrativo para empresas.',
  },
  {
    nome: 'Neuon',
    slug: 'neuon',
    segmento: 'gestao',
    resumo:
      'Consultoria e software house: ERP e processos, orçamento e CAPEX, painéis, sistemas sob medida e IA na gestão. É canal oficial da Mitra.',
    site: 'https://neuon.com.br',
    logo: { w: 640, h: 112 },
  },
  {
    nome: 'Udaya',
    slug: 'udaya',
    segmento: 'gestao',
    resumo:
      'Parceira homologada da Sankhya: implanta, dá suporte e evolui o ERP, com automação de processos, integração de sistemas e indicadores de gestão.',
    logo: { w: 640, h: 157 },
  },
  {
    nome: 'Venter',
    slug: 'venter',
    segmento: 'gestao',
    resumo:
      'Agência de vendas: consultoria em processos comerciais, terceirização comercial e treinamento de equipes.',
    site: 'https://ventervendas.com/site',
    logo: { w: 640, h: 112 },
  },

  // ── Vendas, e-commerce e marketing
  {
    nome: 'Congresse.me',
    slug: 'congresse-me',
    segmento: 'vendas',
    resumo:
      'Plataforma para criar, vender e gerenciar eventos, congressos, cursos e webinars, com inscrição, pagamento, transmissão e certificados.',
    site: 'https://congresseme.com',
    logo: { w: 469, h: 220 },
  },
  {
    nome: 'Maestria',
    slug: 'maestria',
    segmento: 'vendas',
    resumo:
      'Produtora que faz comerciais, filmes institucionais e conteúdo para redes sociais com IA generativa e direção de cinema.',
    site: 'https://fazcommaestria.com.br',
    logo: { w: 450, h: 220 },
  },
  {
    nome: 'RS Soluções Digitais',
    slug: 'rs-solucoes-digitais',
    segmento: 'vendas',
    resumo:
      'Ajuda empresas a vender pela internet: loja virtual, marketplace, ERP, logística e treinamento. Sede em Uberaba.',
    site: 'https://rssolucoesdigitais.com.br',
    logo: { w: 557, h: 220 },
  },
  {
    nome: 'SejaVista',
    slug: 'sejavista',
    segmento: 'vendas',
    resumo:
      'Assessoria e software para licitações e contratos públicos (Vista Tech) e treinamentos (Vista Learn), para empresas que vendem ao governo.',
    site: 'https://sejavista.com.br',
    logo: { w: 640, h: 199 },
  },
  {
    nome: 'Zydon',
    slug: 'zydon',
    segmento: 'vendas',
    resumo:
      'Plataforma de vendas B2B com IA para indústrias e distribuidoras: vendedor de IA no WhatsApp, loja B2B e integração com ERP.',
    site: 'https://zydon.com.br',
    logo: { w: 640, h: 159 },
    selo: 'No Arya enquanto conclui a sede própria',
  },

  // ── Tecnologia, energia e agro
  {
    nome: 'Biopayments',
    slug: 'biopayments',
    segmento: 'servicos',
    resumo: 'Tecnologia de pagamentos: gateway, máquinas de cartão, Pix e plataforma de vendas.',
    site: 'https://biopayments.com.br',
    logo: { w: 640, h: 116 },
  },
  {
    nome: 'iCrop',
    slug: 'icrop',
    segmento: 'servicos',
    resumo:
      'Tecnologia para o agro: gestão de irrigação e uso da água, com estações meteorológicas próprias e IA. Atende produtores e empresas como SLC, Bayer e Corteva.',
    site: 'https://icrop.com.br',
    logo: { w: 594, h: 220 },
  },
  {
    nome: 'MTI',
    slug: 'mti',
    segmento: 'servicos',
    resumo:
      'Minas Tecnologia e Inovação: hub que conecta startups, empresas e investidores, com programas de aceleração e consultoria em inovação.',
    site: 'https://mti.work',
    logo: { w: 427, h: 220 },
  },
  {
    nome: 'Solare Energias Renováveis',
    slug: 'solare',
    segmento: 'servicos',
    resumo: 'Instalação de sistemas de energia solar com baterias.',
    site: 'https://solare.eng.br',
    logo: { w: 640, h: 145 },
  },
  {
    nome: 'Techsphere',
    slug: 'techsphere',
    segmento: 'servicos',
    resumo:
      'Soluções para salas de videoconferência, CFTV e equipamentos multimídia para empresas e escolas.',
    site: 'https://techsphereit.com.br',
    logo: { w: 640, h: 80 },
  },
];
