import { portfolio } from "./siteContent";

// Configuração de busca e medição.
// ga4Id: ID de medição do Google Analytics 4 (ex.: "G-XXXXXXX"). Vazio = não carrega o Analytics.
// googleSiteVerification: código da meta tag do Google Search Console. Vazio = não publica a meta tag.
export const seoConfig = {
  siteUrl: "https://www.mandacaruengenharia.com",
  siteName: "Mandacaru Engenharia",
  ga4Id: "",
  googleSiteVerification: "",
  defaultImage: "/media/lpbens/lpbens-vista-geral.webp",
};

export type Faq = { q: string; a: string };

export type ServicePage = {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: Array<{ title: string; text: string }>;
  deliverables: string[];
  relatedProjects: string[];
  faqs: Faq[];
  image: string;
};

export type ProjectPage = {
  slug: string;
  segment: keyof typeof portfolio;
  projectIndex: number;
  city: string | null;
  title: string;
  description: string;
  h1: string;
  body: string[];
  services: string[];
};

export type CityPage = {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  context: string;
  projects: string[];
  services: string[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "gerenciamento-de-obras",
    name: "Gerenciamento de obras",
    title: "Gerenciamento de obras em São Paulo | Mandacaru Engenharia",
    description: "Gerenciamento de obras logísticas, industriais e comerciais em São Paulo: planejamento, orçamento, contratos, fiscalização de campo e controle de prazo e custo.",
    h1: "Gerenciamento de obras com presença em campo",
    intro: "Assumimos a gestão da obra em nome do proprietário, do investidor ou do ocupante: planejamento, contratação, acompanhamento diário e entrega, com prazo, custo, qualidade e segurança sob controle.",
    sections: [
      { title: "Planejamento e orçamento", text: "Estrutura analítica do projeto, cronograma físico-financeiro, curva ABC de insumos e orçamento de referência para contratar com base em números, não em estimativas soltas." },
      { title: "Contratação e compras", text: "Equalização de propostas, escopo fechado por item, critérios de medição definidos antes de começar e acompanhamento de compras para o material chegar à obra antes da tarefa." },
      { title: "Fiscalização em campo", text: "Equipe presente no canteiro, conferência do executado contra projeto e especificação, registro de ocorrências e decisão técnica rápida para não travar o cronograma." },
      { title: "Medição e controle de custo", text: "Medições mensais, comparação orçado × realizado, controle de aditivos e projeção de custo final para o investidor saber quanto caixa a obra vai pedir em cada etapa." },
    ],
    deliverables: ["Cronograma físico-financeiro", "Orçamento de referência e curva ABC", "Boletins de medição", "Relatórios de avanço com fotos", "Controle de aditivos e projeção de custo final"],
    relatedProjects: ["galpao-leo-madeiras-barueri", "condominio-logistico-lp-bens-cajamar"],
    faqs: [
      { q: "O que faz uma gerenciadora de obras?", a: "Representa o dono da obra: planeja, contrata, fiscaliza e mede os serviços das construtoras e fornecedores, garantindo que prazo, custo e qualidade contratados sejam cumpridos." },
      { q: "A Mandacaru gerencia obras fora da capital?", a: "Sim. Atuamos na Grande São Paulo e no interior paulista, com obras em Barueri, Cajamar e na capital, entre outras cidades." },
      { q: "Vocês também executam a obra?", a: "Sim. Além de gerenciar, executamos obras e reformas com equipe e parceiros qualificados, sempre com a mesma gestão de prazo e custo." },
    ],
    image: "/media/leo/leo-vista-geral.webp",
  },
  {
    slug: "construcao-e-reforma-de-galpoes",
    name: "Construção e reforma de galpões",
    title: "Construção e reforma de galpões logísticos e industriais | Mandacaru",
    description: "Construção, ampliação e reforma de galpões logísticos e industriais em São Paulo: terraplenagem, fundação, piso industrial, drenagem, cobertura e adequações para ocupação.",
    h1: "Construção e reforma de galpões logísticos e industriais",
    intro: "Do terreno ao galpão pronto para operar: conduzimos obras de galpões novos, built-to-suit e especulativos, e reformas e adequações em galpões ocupados sem parar a operação do cliente.",
    sections: [
      { title: "Galpões novos e built-to-suit", text: "Terraplenagem, contenções, drenagem, fundações profundas, piso industrial de alto desempenho, estrutura e cobertura, docas e infraestrutura, com o cronograma alinhado à data de ocupação." },
      { title: "Reformas e adequações para ocupação", text: "Escritórios internos, vestiários, instalações hidráulicas e elétricas, mezaninos, pintura, piso e adequações exigidas pelo novo ocupante, programadas para conviver com a operação." },
      { title: "Manutenção do ativo", text: "Recuperação de coberturas, calhas e drenagem, tratamento de pisos e reparos estruturais que preservam o valor do imóvel e evitam interrupção da operação." },
    ],
    deliverables: ["Orçamento por etapa", "Cronograma com data de ocupação", "Projeto de instalações quando necessário", "Medição mensal", "Entrega com documentação da obra"],
    relatedProjects: ["galpao-leo-madeiras-barueri", "condominio-logistico-lp-bens-cajamar"],
    faqs: [
      { q: "Quanto custa construir um galpão?", a: "Depende do terreno, da fundação, da altura, da capacidade do piso, do número de docas e do padrão de acabamento. Fazemos o orçamento por etapa depois de entender a operação e o terreno." },
      { q: "Dá para reformar o galpão com a operação funcionando?", a: "Sim. Planejamos as frentes de serviço e os horários para que a reforma conviva com a operação, com isolamento de áreas e segurança." },
    ],
    image: "/media/leo/leo-piso-01.webp",
  },
  {
    slug: "mezanino-e-estrutura-metalica",
    name: "Mezanino e estrutura metálica",
    title: "Mezanino metálico, cobertura e estrutura metálica | Mandacaru",
    description: "Montagem, ampliação e desmontagem de mezaninos metálicos, coberturas e estruturas metálicas para galpões e lojas em São Paulo, com projeto, fabricação e montagem coordenados.",
    h1: "Mezaninos, coberturas e estruturas metálicas",
    intro: "Coordenamos projeto, fabricação e montagem de estruturas metálicas em galpões, lojas e escritórios: mezaninos novos, ampliação ou remoção de mezaninos existentes e coberturas metálicas.",
    sections: [
      { title: "Mezaninos metálicos", text: "Mezaninos para escritório, armazenagem ou produção, com escadas, guarda-corpos e piso adequado à carga, integrados às instalações e ao layout do galpão." },
      { title: "Desmontagem e remanejamento", text: "Desmontagem planejada de mezaninos e estruturas existentes, com sequência segura, aproveitamento do material quando possível e entrega da área livre no prazo." },
      { title: "Coberturas metálicas", text: "Coberturas e fechamentos metálicos para áreas externas, docas e ampliações, com calhas e drenagem dimensionadas." },
    ],
    deliverables: ["Levantamento em campo", "Projeto e compatibilização", "Fabricação e montagem coordenadas", "Entrega com documentação"],
    relatedProjects: [],
    faqs: [
      { q: "Mezanino metálico precisa de projeto?", a: "Sim. O mezanino precisa de projeto estrutural com responsável técnico, que define a carga do piso, as ligações e a fundação ou apoio no piso existente." },
      { q: "Vocês fazem desmontagem de mezanino?", a: "Sim. Planejamos a sequência de desmontagem, a segurança e a retirada do material para entregar a área livre." },
    ],
    image: "/media/leo/leo-concluido.jpg",
  },
  {
    slug: "desenvolvimento-imobiliario",
    name: "Desenvolvimento imobiliário",
    title: "Desenvolvimento de galpões e ativos logísticos | Mandacaru",
    description: "Desenvolvimento imobiliário de ativos logísticos e industriais: due diligence, viabilidade, licenciamento e implantação de galpões e condomínios logísticos em São Paulo.",
    h1: "Desenvolvimento de ativos logísticos e industriais",
    intro: "Apoiamos proprietários e investidores desde a escolha do terreno: due diligence técnica, estudo de viabilidade, licenciamentos e implantação do empreendimento.",
    sections: [
      { title: "Due diligence e viabilidade", text: "Análise técnica, ambiental e documental do terreno, estudo de massa, estimativa de custo e prazo para apoiar a decisão de investimento." },
      { title: "Licenciamento", text: "Coordenação dos projetos legais e das aprovações necessárias à implantação, em paralelo ao planejamento da obra." },
      { title: "Implantação", text: "Contratação e gerenciamento da construção com visão de investidor: prazo de entrega, custo final e valorização do ativo." },
    ],
    deliverables: ["Relatório de due diligence", "Estudo de viabilidade", "Plano de licenciamento", "Gerenciamento da implantação"],
    relatedProjects: ["condominio-logistico-lp-bens-cajamar", "galpao-leo-madeiras-barueri"],
    faqs: [
      { q: "O que é built-to-suit?", a: "É o imóvel construído sob medida para um ocupante definido, que o aluga por contrato de longo prazo. O projeto e a obra seguem a operação desse ocupante." },
    ],
    image: "/media/lpbens/lpbens-aereo-01.jpg",
  },
  {
    slug: "fiscalizacao-e-qualidade-de-obras",
    name: "Fiscalização e qualidade de obras",
    title: "Fiscalização de obras e controle de qualidade | Mandacaru",
    description: "Fiscalização de obras e controle de qualidade construtiva: inspeção de serviços, critérios de aceitação, não conformidades e entrega técnica para proprietários e investidores.",
    h1: "Fiscalização de obras e qualidade construtiva",
    intro: "Conferimos em campo se a obra está sendo executada conforme projeto e especificação, antes que o desvio vire retrabalho ou custo escondido.",
    sections: [
      { title: "Inspeção de serviços", text: "Fichas de verificação por serviço, critérios de aceitação claros e registro fotográfico do que foi conferido." },
      { title: "Não conformidades", text: "Identificação, registro e acompanhamento do tratamento de cada desvio até o fechamento." },
      { title: "Recebimento e entrega", text: "Vistorias de recebimento, lista de pendências e documentação para a entrega do imóvel ao ocupante." },
    ],
    deliverables: ["Plano de inspeção", "Registro de não conformidades", "Relatórios fotográficos", "Lista de pendências de entrega"],
    relatedProjects: ["galpao-leo-madeiras-barueri"],
    faqs: [
      { q: "Quando contratar uma fiscalização de obra?", a: "Desde o início da execução. A fiscalização que começa no meio da obra encontra problemas que já viraram custo." },
    ],
    image: "/media/leo/leo-fundacao.webp",
  },
  {
    slug: "reforma-e-implantacao-de-lojas",
    name: "Reforma e implantação de lojas",
    title: "Reforma e implantação de lojas em São Paulo | Mandacaru",
    description: "Reforma, adequação e implantação de lojas e unidades comerciais em São Paulo, com planejamento de frentes para preservar a operação e a experiência do cliente.",
    h1: "Reforma e implantação de lojas",
    intro: "Implantamos e reformamos unidades de varejo com planejamento de frentes, controle de qualidade e prazo de inauguração respeitado.",
    sections: [
      { title: "Novas unidades", text: "Obra civil, instalações, acabamentos e coordenação com fornecedores de mobiliário e comunicação visual até a inauguração." },
      { title: "Reformas com a loja aberta", text: "Frentes de serviço e horários planejados para manter a loja funcionando durante a reforma." },
    ],
    deliverables: ["Cronograma até a inauguração", "Coordenação de fornecedores", "Controle de qualidade de acabamento"],
    relatedProjects: ["obras-de-varejo-sao-paulo"],
    faqs: [
      { q: "Quanto tempo leva a reforma de uma loja?", a: "Depende do tamanho e do escopo. Definimos o cronograma a partir da data de inauguração e planejamos as frentes para cumpri-la." },
    ],
    image: "/media/varejo/varejo-05.jpg",
  },
];

export const projectPages: ProjectPage[] = [
  {
    slug: "galpao-leo-madeiras-barueri",
    segment: "logistica",
    projectIndex: 0,
    city: "barueri",
    title: "Galpão LEO Madeiras em Barueri, 82.000 m² | Mandacaru",
    description: "Centro logístico built-to-suit de 82.000 m² em Barueri – SP, padrão AAA, com mais de 5.200 estacas e piso industrial de alto desempenho. Case Mandacaru Engenharia.",
    h1: "Galpão LEO Madeiras · Barueri – SP",
    body: [
      "Centro logístico de padrão AAA, concebido para operações de grande porte, com piso 100% estaqueado, docas de alta capacidade, pavimento industrial de alto desempenho e infraestrutura de longa vida útil.",
      "A obra percorreu terraplenagem, drenagem, mais de 5.200 estacas de fundação e piso industrial, até o galpão concluído.",
    ],
    services: ["gerenciamento-de-obras", "construcao-e-reforma-de-galpoes", "fiscalizacao-e-qualidade-de-obras"],
  },
  {
    slug: "condominio-logistico-lp-bens-cajamar",
    segment: "logistica",
    projectIndex: 1,
    city: "cajamar",
    title: "Condomínio logístico LP Bens em Cajamar, 60.000 m² | Mandacaru",
    description: "Condomínio logístico especulativo de 60.000 m² em Cajamar – SP, em terreno de 114.000 m², da due diligence ao licenciamento e ao gerenciamento da obra em 10 meses.",
    h1: "Condomínio logístico LP Bens · Cajamar – SP",
    body: [
      "Condomínio logístico conduzido desde a due diligence imobiliária até o desenvolvimento, licenciamento e gerenciamento da obra, com implantação de 114.000 m² de área total.",
      "A implantação, com terraplenagem, taludes, drenagem e os galpões em operação, foi feita em 10 meses.",
    ],
    services: ["desenvolvimento-imobiliario", "gerenciamento-de-obras", "construcao-e-reforma-de-galpoes"],
  },
  {
    slug: "obras-de-varejo-sao-paulo",
    segment: "varejo",
    projectIndex: 0,
    city: "sao-paulo",
    title: "Obras de varejo em São Paulo: implantação e reforma de lojas | Mandacaru",
    description: "Acervo de obras de varejo da Mandacaru em São Paulo: implantação e reforma de lojas, com mais de 20.000 m² entregues.",
    h1: "Obras de varejo · São Paulo – SP",
    body: [
      "Seleção de obras varejistas realizadas pela Mandacaru, com coordenação técnica, planejamento de frentes, controle de qualidade e atenção à experiência do cliente final.",
      "São mais de 20.000 m² de lojas de varejo entregues em São Paulo.",
    ],
    services: ["reforma-e-implantacao-de-lojas", "gerenciamento-de-obras"],
  },
  {
    slug: "reformas-residenciais",
    segment: "residencial",
    projectIndex: 0,
    city: null,
    title: "Reformas residenciais e interiores de alto padrão | Mandacaru",
    description: "Acervo residencial da Mandacaru: reformas, interiores, áreas de lazer e paisagismo com o mesmo rigor de planejamento das obras corporativas.",
    h1: "Reformas residenciais e interiores",
    body: [
      "Uma seleção de intervenções residenciais conduzidas com o mesmo rigor de planejamento, acompanhamento e execução aplicado aos empreendimentos corporativos.",
    ],
    services: ["gerenciamento-de-obras"],
  },
];

export const cityPages: CityPage[] = [
  {
    slug: "barueri",
    name: "Barueri",
    title: "Construtora e gerenciamento de obras em Barueri – SP | Mandacaru",
    description: "Construção de galpões, reformas e gerenciamento de obras em Barueri e Alphaville. Case: galpão logístico de 82.000 m² entregue pela Mandacaru em Barueri.",
    h1: "Obras e gerenciamento de obras em Barueri – SP",
    intro: "Barueri e Alphaville concentram galpões logísticos, centros de distribuição e escritórios corporativos às margens da Castello Branco e do Rodoanel. A Mandacaru atua na região com construção, reforma e gerenciamento de obras.",
    context: "Em Barueri gerenciamos o galpão LEO Madeiras, centro logístico AAA de 82.000 m² com mais de 5.200 estacas.",
    projects: ["galpao-leo-madeiras-barueri"],
    services: ["construcao-e-reforma-de-galpoes", "gerenciamento-de-obras", "mezanino-e-estrutura-metalica", "fiscalizacao-e-qualidade-de-obras"],
  },
  {
    slug: "cajamar",
    name: "Cajamar",
    title: "Construção de galpões e condomínios logísticos em Cajamar – SP | Mandacaru",
    description: "Construção, reforma e gerenciamento de obras de galpões e condomínios logísticos em Cajamar, no eixo da Anhanguera. Case: condomínio de 60.000 m² implantado em 10 meses.",
    h1: "Galpões e condomínios logísticos em Cajamar – SP",
    intro: "Cajamar, no eixo da Rodovia Anhanguera e do Rodoanel, é um dos principais polos de condomínios logísticos do país. A Mandacaru atua na região do desenvolvimento à obra e à manutenção dos galpões.",
    context: "Em Cajamar conduzimos o condomínio logístico LP Bens, com 60.000 m² construídos em 114.000 m² de terreno, da due diligence à obra em 10 meses.",
    projects: ["condominio-logistico-lp-bens-cajamar"],
    services: ["desenvolvimento-imobiliario", "construcao-e-reforma-de-galpoes", "gerenciamento-de-obras", "mezanino-e-estrutura-metalica"],
  },
  {
    slug: "sao-paulo",
    name: "São Paulo",
    title: "Construtora para obras comerciais e reforma de lojas em São Paulo | Mandacaru",
    description: "Reforma e implantação de lojas, obras comerciais e corporativas e gerenciamento de obras na cidade de São Paulo. Mais de 20.000 m² de varejo entregues.",
    h1: "Obras comerciais e corporativas em São Paulo – SP",
    intro: "Na capital, a Mandacaru implanta e reforma lojas, escritórios e unidades comerciais, planejando cada frente para preservar a operação do cliente.",
    context: "São mais de 20.000 m² de lojas de varejo entregues em São Paulo.",
    projects: ["obras-de-varejo-sao-paulo"],
    services: ["reforma-e-implantacao-de-lojas", "gerenciamento-de-obras", "fiscalizacao-e-qualidade-de-obras"],
  },
];

export const findService = (slug: string) => servicePages.find((page) => page.slug === slug);
export const findProject = (slug: string) => projectPages.find((page) => page.slug === slug);
export const findCity = (slug: string) => cityPages.find((page) => page.slug === slug);

export const homeSeo = {
  title: "Mandacaru Engenharia | Construção e gerenciamento de obras de galpões em SP",
  description: "Construtora e gerenciadora de obras logísticas, industriais e comerciais em São Paulo: galpões, built-to-suit, mezaninos, reformas e lojas. +450 mil m² gerenciados.",
};
