/**
 * ============================================================================
 * CONFIGURAÇÃO CENTRAL DA HGM EMPREENDIMENTOS (dados-loja.js)
 * ============================================================================
 * Este é o ÚNICO arquivo que você precisa editar para atualizar links,
 * contatos, marcas, categorias e produtos do site.
 *
 * DICA IMPORTANTE:
 * - Edite apenas os textos que ficam entre aspas ("...").
 * - Mantenha as vírgulas, colchetes [ ] e chaves { } no lugar.
 * - Campos opcionais (cnpj, email, instagram, horarioAtendimento):
 *   se ficarem vazios (""), não aparecem no site automaticamente.
 * ============================================================================
 */

window.DADOS_HGM = {
  empresa: {
    nome: "HGM Empreendimentos",
    slogan: "Soluções em Lubrificantes, Filtros e Aditivos para Linha Automotiva e Pesada",
    descricaoCurta:
      "Fornecimento ágil e confiável de lubrificantes, filtros, aditivos e químicos de manutenção para veículos leves, utilitários, frotas e linha pesada.",
    cidadeUf: "Bom Jesus do Itabapoana - RJ",

    // Campos opcionais: preencha entre as aspas quando quiser exibir no site.
    // Exemplo CNPJ: "00.000.000/0001-00"
    cnpj: "",
    // Exemplo E-mail: "contato@hgmempreendimentos.com.br"
    email: "",
    // Exemplo Instagram: "@hgmempreendimentos" ou "https://instagram.com/seu_perfil"
    instagram: "",
    // Exemplo Horário: "Seg. a Sex., das 08h às 18h"
    horarioAtendimento: ""
  },

  links: {
    // Link principal da sua loja oficial no Mercado Livre
    mercadoLivreLoja: "https://www.mercadolivre.com.br/pagina/7oot6mci"
  },

  // Faixa editável "Principais Marcas que Trabalhamos"
  // Para adicionar ou remover uma marca, basta editar esta lista.
  marcas: [
    "Tecfil",
    "Mann-Filter",
    "Mobil",
    "Petronas",
    "Lubrax",
    "Paraflu",
    "Wega",
    "Fleetguard",
    "Koube",
    "Bosch"
  ],

  // As 5 categorias principais do catálogo HGM
  categorias: [
    {
      id: "lubrificantes",
      nome: "Lubrificantes",
      segmento: "Linha Leve e Pesada",
      icone: "lubrificantes",
      descricao:
        "Óleos minerais, semissintéticos e sintéticos de alta performance para proteção contra desgaste e máxima durabilidade do conjunto mecânico.",
      itens: [
        "Óleos de Motor",
        "Transmissão",
        "Diferencial",
        "Hidráulicos"
      ],
      linkMercadoLivre: "https://www.mercadolivre.com.br/pagina/7oot6mci"
    },
    {
      id: "filtros",
      nome: "Filtros em Geral",
      segmento: "Automotivo e Diesel",
      icone: "filtros",
      descricao:
        "Filtragem eficiente para motores a gasolina, flex e diesel pesado, retendo impurezas e protegendo bicos injetores e turbinas.",
      itens: [
        "Filtros de Óleo",
        "Filtros de Ar",
        "Combustível e Cabine",
        "Separadores de Água"
      ],
      linkMercadoLivre: "https://www.mercadolivre.com.br/pagina/7oot6mci"
    },
    {
      id: "aditivos",
      nome: "Aditivos de Radiador e Arrefecimento",
      segmento: "Proteção Térmica",
      icone: "aditivos",
      descricao:
        "Fórmulas orgânicas e inorgânicas que evitam fervura, congelamento e corrosão interna em blocos, cabeçotes e radiadores.",
      itens: [
        "Aditivos Concentrados",
        "Prontos para Uso",
        "Água Desmineralizada",
        "Limpa Radiador"
      ],
      linkMercadoLivre: "https://www.mercadolivre.com.br/pagina/7oot6mci"
    },
    {
      id: "quimicos",
      nome: "Graxas e Químicos de Manutenção",
      segmento: "Oficinas e Frotas",
      icone: "quimicos",
      descricao:
        "Produtos indispensáveis para lubrificação de rolamentos, limpeza técnica de sistemas e manutenção preventiva na oficina ou na estrada.",
      itens: [
        "Graxas Industriais",
        "Desengripantes",
        "Descarbonizantes",
        "Limpa Contato"
      ],
      linkMercadoLivre: "https://www.mercadolivre.com.br/pagina/7oot6mci"
    },
    {
      id: "revisao",
      nome: "Peças e Itens de Revisão Rápida",
      segmento: "Manutenção Periódica",
      icone: "revisao",
      descricao:
        "Componentes essenciais de giro rápido para manter a visibilidade, iluminação, climatização e o sincronismo sempre em dia.",
      itens: [
        "Palhetas",
        "Lâmpadas Automotivas",
        "Correias",
        "Higienizadores de Ar"
      ],
      linkMercadoLivre: "https://www.mercadolivre.com.br/pagina/7oot6mci"
    }
  ],

  // Vitrine "Campeões de Venda" (produtos ilustrativos por categoria)
  // Você pode trocar o linkMercadoLivre de cada item pelo link direto do anúncio.
  produtosDestaque: [
    {
      id: "prod-01",
      nome: "Óleo Diesel Pesado 15W40 Balde 20L",
      categoriaId: "lubrificantes",
      categoriaNome: "Lubrificantes",
      aplicacao: "Linha Pesada",
      destaqueTag: "Alta Procura",
      descricaoCurta:
        "Lubrificante multiviscoso para motores diesel turboalimentados de caminhões, ônibus, tratores e máquinas pesadas.",
      imagem: "assets/img/prod-oleo-pesado.jpg",
      linkMercadoLivre: "https://www.mercadolivre.com.br/pagina/7oot6mci"
    },
    {
      id: "prod-02",
      nome: "Óleo Sintético 5W30 Alta Performance",
      categoriaId: "lubrificantes",
      categoriaNome: "Lubrificantes",
      aplicacao: "Linha Leve",
      destaqueTag: "Economia e Proteção",
      descricaoCurta:
        "Formulação sintética para motores modernos flex, gasolina e utilitários leves, com partida rápida a frio e controle de borra.",
      imagem: "assets/img/prod-oleo-sintetico.jpg",
      linkMercadoLivre: "https://www.mercadolivre.com.br/pagina/7oot6mci"
    },
    {
      id: "prod-03",
      nome: "Kit Filtros Completo (Óleo, Ar, Combustível e Cabine)",
      categoriaId: "filtros",
      categoriaNome: "Filtros em Geral",
      aplicacao: "Leve e Pesada",
      destaqueTag: "Revisão Completa",
      descricaoCurta:
        "Conjunto prático para revisão periódica com alta capacidade de retenção de partículas e vedação sob especificação original.",
      imagem: "assets/img/prod-kit-filtros.jpg",
      linkMercadoLivre: "https://www.mercadolivre.com.br/pagina/7oot6mci"
    },
    {
      id: "prod-04",
      nome: "Filtro Separador de Água Diesel Pesado",
      categoriaId: "filtros",
      categoriaNome: "Filtros em Geral",
      aplicacao: "Linha Pesada",
      destaqueTag: "Linha Diesel",
      descricaoCurta:
        "Proteção essencial contra água e contaminantes no óleo diesel, preservando bombas e unidades injetoras de alta pressão.",
      imagem: "assets/img/prod-filtro-separador.jpg",
      linkMercadoLivre: "https://www.mercadolivre.com.br/pagina/7oot6mci"
    },
    {
      id: "prod-05",
      nome: "Aditivo Orgânico Concentrado para Radiador + Água Desmineralizada",
      categoriaId: "aditivos",
      categoriaNome: "Aditivos de Radiador e Arrefecimento",
      aplicacao: "Leve e Pesada",
      destaqueTag: "Proteção Térmica",
      descricaoCurta:
        "Solução anticorrosiva de longa duração contra cavitação, ferrugem e superaquecimento em sistemas de arrefecimento.",
      imagem: "assets/img/prod-aditivo-radiador.jpg",
      linkMercadoLivre: "https://www.mercadolivre.com.br/pagina/7oot6mci"
    },
    {
      id: "prod-06",
      nome: "Graxa Azul para Rolamentos + Kit Químicos de Manutenção",
      categoriaId: "quimicos",
      categoriaNome: "Graxas e Químicos de Manutenção",
      aplicacao: "Leve e Pesada",
      destaqueTag: "Uso Profissional",
      descricaoCurta:
        "Graxa de lítio com elevada resistência à carga e à água acompanhada de desengripante, descarbonizante e limpa contato.",
      imagem: "assets/img/prod-graxas-quimicos.jpg",
      linkMercadoLivre: "https://www.mercadolivre.com.br/pagina/7oot6mci"
    },
    {
      id: "prod-07",
      nome: "Kit Revisão Rápida: Palhetas, Correias e Lâmpadas Automotivas",
      categoriaId: "revisao",
      categoriaNome: "Peças e Itens de Revisão Rápida",
      aplicacao: "Leve e Pesada",
      destaqueTag: "Reposição Ágil",
      descricaoCurta:
        "Itens de manutenção preventiva e segurança viária selecionados para reposição rápida em veículos de passeio e utilitários.",
      imagem: "assets/img/prod-revisao-rapida.jpg",
      linkMercadoLivre: "https://www.mercadolivre.com.br/pagina/7oot6mci"
    }
  ],

  // Os 4 diferenciais oficiais da operação HGM no Mercado Livre
  diferenciais: [
    {
      icone: "original",
      titulo: "Produtos 100% Originais",
      descricao:
        "Trabalhamos apenas com itens de procedência garantida e distribuidores autorizados, protegendo o motor e o sistema do seu veículo."
    },
    {
      icone: "nota",
      titulo: "Emissão de Nota Fiscal",
      descricao:
        "Todas as compras acompanham Nota Fiscal emitida regularmente, atendendo Pessoa Física (CPF), Oficinas Mecânicas e Empresas (CNPJ)."
    },
    {
      icone: "envio",
      titulo: "Envio Rápido via Mercado Envios",
      descricao:
        "Logística integrada ao Mercado Envios para despachar seu pedido com agilidade, rastreamento completo e entrega em todo o Brasil."
    },
    {
      icone: "compra",
      titulo: "Compra Garantida Mercado Livre",
      descricao:
        "Finalize seu pedido dentro do ambiente seguro do Mercado Livre, com diversas opções de parcelamento e proteção ao comprador."
    }
  ]
};
