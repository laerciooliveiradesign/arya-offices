// Empresas que ocupam o Arya Offices (página /empresas).
//
// Para incluir ou atualizar uma empresa:
//  - logo: arquivo em public/assets/empresas/{slug}.webp (versão clara, fundo transparente),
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
    titulo: 'Serviços de TI, energia e agro',
    descricao: 'Infraestrutura, manutenção e tecnologia aplicada a energia e ao campo.',
  },
];

export const empresas: Empresa[] = [
  // ── Inteligência artificial e dados
  {
    nome: 'ATOM | Group Global',
    slug: 'atom',
    segmento: 'ia-dados',
    resumo:
      'Plataforma que une inteligência artificial e automação para empresas de serviço em campo: planeja rotas, acompanha a operação em tempo real, organiza estoques e atende clientes. São mais de 12 anos de experiência.',
    logo: { w: 559, h: 220 },
  },
  {
    nome: 'Mitra',
    slug: 'mitra',
    segmento: 'ia-dados',
    resumo:
      'Plataforma de inteligência artificial corporativa que conecta sistemas, constrói aplicações personalizadas e implanta agentes autônomos que executam processos de ponta a ponta.',
    logo: { w: 640, h: 185 },
    selo: 'No Arya enquanto conclui a sede própria',
  },
  {
    nome: 'PowerOfData',
    slug: 'powerofdata',
    segmento: 'ia-dados',
    resumo:
      'Acelera a inteligência de dados nas empresas com tecnologia de fácil adoção, time especializado e metodologia própria. Instalou no Arya o seu Centro de Pesquisa, Desenvolvimento e Inovação em Uberlândia.',
    logo: { w: 640, h: 84 },
    selo: 'Primeira empresa do Arya',
  },
  {
    nome: 'Xtrategie',
    slug: 'xtrategie',
    segmento: 'ia-dados',
    resumo:
      'Inteligência de mercado desde 2009, com mais de 1.000 projetos no Brasil e no exterior. Usa ciência de dados e automação para traduzir a voz do mercado em análises e projeções de tendências.',
    logo: { w: 640, h: 120 },
  },

  // ── Gestão, ERP e consultoria
  {
    nome: 'Alianzo',
    slug: 'alianzo',
    segmento: 'gestao',
    resumo:
      'Ecossistema de gestão empresarial: auditoria independente, BPO contábil, consultoria, reforma tributária, estruturação societária, M&A e serviços financeiros, com a tecnologia no centro das entregas.',
    logo: { w: 640, h: 128 },
  },
  {
    nome: 'L&P Gestão de Negócios',
    slug: 'lp-gestao',
    segmento: 'gestao',
  },
  {
    nome: 'Neuon',
    slug: 'neuon',
    segmento: 'gestao',
    resumo:
      'Consultoria, ERP, desenvolvimento e sustentação de sistemas, agora também com Business Intelligence, automação, integrações e produtos digitais próprios.',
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

  // ── Vendas, e-commerce e marketing
  {
    nome: 'Congresse.me',
    slug: 'congresse-me',
    segmento: 'vendas',
    resumo:
      'Plataforma para criar eventos, congressos, webinars, cursos e comunidades, acompanhando cada participante da captação do lead à venda de ingressos e produtos.',
    logo: { w: 469, h: 220 },
  },
  {
    nome: 'Maestria',
    slug: 'maestria',
    segmento: 'vendas',
    resumo:
      'Produtora 100% digital e remota que faz filmes com inteligência artificial para clientes de todo o Brasil.',
    logo: { w: 450, h: 220 },
  },
  {
    nome: 'RS Soluções Digitais',
    slug: 'rs-solucoes-digitais',
    segmento: 'vendas',
    resumo:
      'Há mais de 15 anos estrutura operações digitais que vendem: loja virtual, marketplaces, ERP, logística, tráfego e capacitação de equipes. Já atendeu mais de 500 empresas.',
    logo: { w: 557, h: 220 },
  },
  {
    nome: 'SejaVista',
    slug: 'sejavista',
    segmento: 'vendas',
    resumo:
      'Tecnologia e gestão para vender ao governo. O app Vista Tech organiza editais, documentos, prazos e contratos, e o Vista Prime conduz a operação de licitações como BPO.',
    logo: { w: 640, h: 199 },
  },
  {
    nome: 'Venter Soluções Comerciais',
    slug: 'venter',
    segmento: 'vendas',
  },
  {
    nome: 'Zydon',
    slug: 'zydon',
    segmento: 'vendas',
    resumo:
      'Plataforma de e-commerce B2B integrada aos sistemas de gestão, que ajuda indústrias e distribuidoras a digitalizar as vendas e otimizar o processo comercial.',
    logo: { w: 640, h: 159 },
    selo: 'No Arya enquanto conclui a sede própria',
  },

  // ── Serviços de TI, energia e agro
  {
    nome: 'iCrop',
    slug: 'icrop',
    segmento: 'servicos',
  },
  {
    nome: 'MTI',
    slug: 'mti',
    segmento: 'servicos',
  },
  {
    nome: 'Solare Energias Renováveis',
    slug: 'solare',
    segmento: 'servicos',
  },
  {
    nome: 'Techsphere',
    slug: 'techsphere',
    segmento: 'servicos',
  },
];
