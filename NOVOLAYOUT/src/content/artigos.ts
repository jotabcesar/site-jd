export type Artigo = {
  slug: string;
  tag: string;
  titulo: string;
  resumo: string;
  leitura: string;
  publicado: string;
  secoes: { h: string; p: string }[];
  referencias: string[];
};

const aviso =
  "Conteúdo educativo. A conduta, os exames e a documentação devem ser definidos por profissional habilitado e pelas autoridades responsáveis por cada caso.";

export const AVISO_EDUCATIVO = aviso;

export const artigos: Artigo[] = [
  {
    slug: "quarentena-bovinos-exportacao",
    tag: "Exportação",
    titulo: "Como funciona uma quarentena de bovinos para exportação",
    resumo:
      "Entenda planejamento, ingresso, isolamento, vigilância sanitária, registros e liberação de bovinos antes da exportação.",
    leitura: "6 min",
    publicado: "26 de julho de 2026",
    secoes: [
      {
        h: "Por que a quarentena existe",
        p: "A quarentena não é apenas um período de espera. Ela organiza o isolamento sanitário, a observação clínica, os exames, a identificação e a documentação exigida para demonstrar que o lote atende às condições acordadas com o país importador. O protocolo aplicável muda conforme destino, finalidade e situação sanitária, por isso o planejamento deve partir dos requisitos oficiais vigentes.",
      },
      {
        h: "Planejamento antes do ingresso",
        p: "Antes da chegada, a equipe confere capacidade do estabelecimento, origem e identificação dos animais, Guia de Trânsito Animal, cronograma, disponibilidade de alimentação e água, áreas de manejo, biosseguridade e plano de contingência. Divergências detectadas cedo evitam mistura de lotes, atrasos e retrabalho documental.",
      },
      {
        h: "Rotina durante o isolamento",
        p: "No período definido pela certificação aplicável, são monitorados comportamento, consumo, sinais clínicos, mortalidade, intercorrências e condições ambientais. Entradas de pessoas, veículos, insumos e equipamentos precisam seguir fluxo controlado. Coletas, tratamentos permitidos e resultados laboratoriais devem ficar vinculados ao animal ou lote correto.",
      },
      {
        h: "Fechamento e embarque",
        p: "A liberação depende da conferência final entre animais, registros, exames, documentos sanitários e logística. O médico-veterinário habilitado e a autoridade competente avaliam o atendimento aos requisitos. A documentação deve acompanhar o fluxo até o ponto de saída, preservando rastreabilidade e evidências.",
      },
      {
        h: "Erros que mais causam problemas",
        p: "Os riscos mais comuns são cronograma incompatível, identificação divergente, documentos incompletos, falhas de segregação, registro tardio e comunicação fragmentada. Uma coordenação única, listas de verificação e responsáveis definidos tornam o processo mais previsível.",
      },
    ],
    referencias: [
      "Exportação de animais e produtos de origem animal — MAPA",
      "Manual do Vigiagro — MAPA",
      "Guia de Trânsito Animal — MAPA",
    ],
  },
  {
    slug: "o-que-e-epe-etapas",
    tag: "EPE",
    titulo: "O que é uma EPE e quais são suas etapas",
    resumo:
      "Conheça a função do Estabelecimento de Pré-Embarque e as etapas para estrutura, habilitação e operação segura.",
    leitura: "6 min",
    publicado: "26 de julho de 2026",
    secoes: [
      {
        h: "Definição",
        p: "O Estabelecimento de Pré-Embarque, ou EPE, é uma instalação privada habilitada para receber e manter animais destinados à exportação durante o isolamento e a preparação anteriores ao transporte internacional. Sua função combina biosseguridade, bem-estar, controle de lotes, suporte à certificação e organização logística.",
      },
      {
        h: "Diagnóstico da estrutura",
        p: "A avaliação inicial considera localização, cercas, currais, embarcadouros, drenagem, água, alimentação, áreas de isolamento, limpeza, controle de acesso e capacidade compatível. Não basta haver espaço físico: o fluxo precisa reduzir contato indevido e permitir inspeção, manejo e registros confiáveis.",
      },
      {
        h: "Procedimentos e equipe",
        p: "A operação requer procedimentos escritos, definição de responsabilidades, treinamento, registros sanitários, controle de visitantes e veículos, manejo de resíduos e resposta a ocorrências. O acompanhamento veterinário deve estar articulado com equipe operacional e autoridades.",
      },
      {
        h: "Habilitação e manutenção",
        p: "A documentação e a estrutura são avaliadas segundo a norma e a finalidade da operação. Depois de habilitada, a EPE precisa manter condições, evidências e rotinas; mudanças de estrutura, capacidade ou procedimento devem ser avaliadas antes de afetarem operações.",
      },
      {
        h: "Preparação de cada operação",
        p: "Cada embarque tem requisitos próprios. O EPE organiza recepção, formação de lotes, quarentena, exames, alimentação, bem-estar, conferência documental e saída. Auditorias internas e simulações ajudam a identificar lacunas antes da fiscalização.",
      },
    ],
    referencias: ["Novas regras para exportação de animais vivos — MAPA", "Exportação — MAPA"],
  },
  {
    slug: "documentacao-sanitaria-exportacao-animais",
    tag: "Documentação",
    titulo: "Documentação sanitária para exportação de animais",
    resumo:
      "Veja como organizar requisitos do destino, GTA, exames, identificação, certificados e registros para exportação.",
    leitura: "6 min",
    publicado: "26 de julho de 2026",
    secoes: [
      {
        h: "Comece pelo requisito do destino",
        p: "A documentação correta nasce do requisito sanitário acordado entre o Brasil e o país importador. Espécie, finalidade, origem e modal de transporte alteram exigências. Trabalhar com uma lista genérica sem conferir a versão vigente pode gerar lacunas.",
      },
      {
        h: "Documentos que se conectam",
        p: "Conforme o caso, o processo reúne identificação dos animais, documentos de origem, GTA, declarações, vacinação, tratamentos, laudos laboratoriais e certificação veterinária internacional. Os nomes, quantidades, datas e identificadores precisam ser coerentes em todos os documentos.",
      },
      {
        h: "Exames e prazos",
        p: "Exames têm método, amostra, laboratório, janela de coleta e prazo de validade. O cronograma deve considerar coleta, transporte, processamento, eventual repetição e emissão do certificado. Resultado isolado sem vínculo claro com o animal ou lote perde valor documental.",
      },
      {
        h: "Conferência e versão final",
        p: "Uma conferência em camadas — técnica, cadastral e logística — reduz erros. Arquivos devem ser legíveis, completos e protegidos contra alterações indevidas. A versão usada no embarque precisa coincidir com o lote efetivamente transportado.",
      },
      {
        h: "Organização prática",
        p: "Use matriz de requisitos, índice documental, controle de versões e responsável por cada entrega. Guarde evidências de comunicação e alterações. A decisão e emissão oficiais cabem às autoridades e profissionais habilitados.",
      },
    ],
    referencias: [
      "Exportação de animais e produtos de origem animal — MAPA",
      "Manual do Vigiagro — MAPA",
      "Guia de Trânsito Animal — MAPA",
    ],
  },
  {
    slug: "rastreabilidade-fiscal-sanitaria-aduaneira",
    tag: "Compliance",
    titulo: "Rastreabilidade fiscal, sanitária e aduaneira",
    resumo:
      "Como ligar origem, identificação animal, documentos fiscais, sanitários e aduaneiros sem perder a cadeia de evidências.",
    leitura: "6 min",
    publicado: "26 de julho de 2026",
    secoes: [
      {
        h: "Uma mesma operação, três trilhas",
        p: "A trilha fiscal demonstra a movimentação econômica; a sanitária acompanha origem, trânsito, saúde e identificação; a aduaneira sustenta despacho e saída. Elas não devem ser pastas isoladas: quantidades, datas, partes e identificadores precisam formar uma narrativa única.",
      },
      {
        h: "Chaves de ligação",
        p: "Número individual ou lote, propriedade de origem, GTA, documento fiscal, veículo, EPE, laudo e certificado são chaves que permitem reconstruir o caminho. O SISBOV apoia a rastreabilidade individual quando exigida, mas não substitui os demais controles.",
      },
      {
        h: "Reconciliação",
        p: "A equipe deve comparar entradas e saídas, baixas, perdas justificadas, substituições, datas e saldos. Toda diferença precisa de explicação e evidência contemporânea ao fato. Planilhas sem fonte ou documentos renomeados sem controle aumentam o risco.",
      },
      {
        h: "Governança documental",
        p: "Defina padrão de nomes, permissões, versionamento, responsáveis e prazo de guarda. Preserve arquivos originais e registre correções. Em uma fiscalização, a rapidez para localizar documentos é tão importante quanto a existência deles.",
      },
      {
        h: "Quando buscar apoio",
        p: "Operações complexas, notificações fiscais, divergências históricas ou documentos de vários estados exigem análise coordenada. O suporte técnico organiza fatos e evidências; a estratégia jurídica e as manifestações formais devem ser conduzidas pelos profissionais competentes.",
      },
    ],
    referencias: [
      "Rastreabilidade Animal — MAPA",
      "SISBOV — MAPA",
      "Guia de Trânsito Animal — MAPA",
    ],
  },
  {
    slug: "quando-solicitar-exames-laboratoriais-pets",
    tag: "Pets",
    titulo: "Quando solicitar exames laboratoriais para pets",
    resumo:
      "Entenda quando exames ajudam na prevenção, diagnóstico, acompanhamento e avaliação pré-operatória de cães e gatos.",
    leitura: "6 min",
    publicado: "26 de julho de 2026",
    secoes: [
      {
        h: "A decisão começa na consulta",
        p: "Exames laboratoriais complementam histórico e exame físico. Eles podem ser indicados quando há sintomas, mudança de comportamento, perda de peso, alteração de apetite, vômitos, diarreia, sede excessiva, problemas urinários ou suspeita de infecção. O médico-veterinário escolhe os testes conforme o caso.",
      },
      {
        h: "Prevenção e fases da vida",
        p: "Check-ups podem detectar alterações antes de sinais evidentes, especialmente em idosos, animais com doença crônica, filhotes vulneráveis ou pets que usam medicação contínua. Frequência e painel variam com idade, espécie, raça, histórico e risco.",
      },
      {
        h: "Antes de procedimentos",
        p: "Hemograma e avaliações bioquímicas podem apoiar a análise pré-anestésica, mas não existe pacote universal. Cirurgia, anestesia, estado clínico e medicamentos influenciam a escolha. Testes adicionais podem ser necessários.",
      },
      {
        h: "Acompanhamento",
        p: "Doenças renais, hepáticas, endócrinas, infecciosas e hematológicas podem exigir medições seriadas. Comparar resultados no tempo ajuda a avaliar resposta, desde que método, laboratório e contexto clínico sejam considerados.",
      },
      {
        h: "Como obter um resultado útil",
        p: "Informe medicamentos, jejum, horário, dieta e alterações recentes. Siga orientação de coleta e acondicionamento. Nunca suspenda tratamento ou imponha jejum sem orientação. Resultado deve ser interpretado pelo veterinário, não por valores isolados da internet.",
      },
    ],
    referencias: [
      "Conselho Federal de Medicina Veterinária",
      "Manual de Boas Práticas Agropecuárias em Bovinos — MAPA",
    ],
  },
  {
    slug: "exames-comuns-bovinos-equinos",
    tag: "Grandes animais",
    titulo: "Exames mais comuns em bovinos e equinos",
    resumo:
      "Panorama dos exames laboratoriais usados em rebanhos e equinos e por que a indicação depende do objetivo sanitário.",
    leitura: "6 min",
    publicado: "26 de julho de 2026",
    secoes: [
      {
        h: "Objetivo define o painel",
        p: "Em grandes animais, o exame pode atender um indivíduo, um lote, reprodução, trânsito, compra, exportação ou programa sanitário. A amostragem e a interpretação mudam conforme prevalência, idade, manejo, vacinação e finalidade.",
      },
      {
        h: "Hematologia e bioquímica",
        p: "Hemograma auxilia na avaliação de anemia, inflamação e resposta orgânica. Perfis bioquímicos avaliam funções e equilíbrio metabólico. Em bovinos, painéis podem apoiar investigação nutricional e de rebanho; em equinos, desempenho, recuperação e sinais clínicos orientam a seleção.",
      },
      {
        h: "Sorologia e diagnóstico de agentes",
        p: "Testes sorológicos e moleculares podem pesquisar exposição ou presença de agentes, conforme doença, fase e regra oficial. Um resultado positivo ou negativo precisa ser interpretado com sensibilidade, especificidade, vacinação, janela diagnóstica e histórico.",
      },
      {
        h: "Parasitologia e reprodução",
        p: "Exames de fezes apoiam controle racional de parasitas e evitam tratamentos cegos. Avaliações reprodutivas e testes específicos contribuem para decisões de manejo. Programas oficiais têm amostras, laboratórios e documentos próprios.",
      },
      {
        h: "Qualidade da amostra",
        p: "Identificação, tubo correto, volume, temperatura, tempo e transporte interferem diretamente. Em lote, plano amostral inadequado pode produzir conclusão enganosa. O veterinário define estratégia e relaciona o laboratório ao problema real.",
      },
    ],
    referencias: [
      "Conselho Federal de Medicina Veterinária",
      "Manual de Boas Práticas Agropecuárias em Bovinos — MAPA",
    ],
  },
  {
    slug: "preparo-animais-coleta-laboratorial",
    tag: "Laboratório",
    titulo: "Como preparar animais para coleta laboratorial",
    resumo:
      "Cuidados com identificação, jejum, manejo, contenção, acondicionamento e transporte de amostras veterinárias.",
    leitura: "6 min",
    publicado: "26 de julho de 2026",
    secoes: [
      {
        h: "Confirme a orientação",
        p: "Antes da coleta, confirme exame, amostra, recipiente, volume, preparo e prazo. Jejum não é obrigatório para todo teste e pode ser contraindicado em filhotes, pacientes frágeis ou espécies específicas. Siga a orientação do veterinário e do laboratório.",
      },
      {
        h: "Identifique sem ambiguidade",
        p: "Nome ou número do animal, tutor ou propriedade, espécie, sexo, idade, lote, data e hora devem acompanhar a amostra. Em rebanhos, etiquetas repetidas ou preenchidas depois da coleta são fonte frequente de troca.",
      },
      {
        h: "Reduza estresse e risco",
        p: "Planeje local, equipe e contenção. Manejo calmo melhora bem-estar e segurança e pode reduzir alterações relacionadas ao estresse. Equipamentos devem estar prontos antes de aproximar o animal.",
      },
      {
        h: "Preserve a amostra",
        p: "Tubo, anticoagulante, homogeneização, proteção da luz, refrigeração e tempo até o processamento dependem do exame. Não congele ou refrigere automaticamente. Embalagem deve evitar vazamento, quebra e contato indevido.",
      },
      {
        h: "Registre intercorrências",
        p: "Dificuldade, hemólise aparente, volume insuficiente, medicação, alimentação ou atraso de transporte devem ser informados. Às vezes, repetir a coleta é mais seguro que interpretar material comprometido.",
      },
    ],
    referencias: [
      "Conselho Federal de Medicina Veterinária",
      "Manual de Boas Práticas Agropecuárias em Bovinos — MAPA",
    ],
  },
  {
    slug: "cuidados-veterinarios-antes-transporte",
    tag: "Bem-estar",
    titulo: "Cuidados veterinários antes do transporte de animais",
    resumo:
      "Planejamento de aptidão, manejo, documentação, veículo, clima e contingências antes de transportar animais.",
    leitura: "6 min",
    publicado: "26 de julho de 2026",
    secoes: [
      {
        h: "Avalie aptidão",
        p: "Antes do embarque, deve-se avaliar se cada animal está apto à viagem. Lesões, doença, fraqueza, estágio reprodutivo, idade e capacidade de caminhar exigem atenção. Animal inapto não deve seguir apenas para cumprir cronograma.",
      },
      {
        h: "Planeje a viagem",
        p: "Distância, duração, clima, paradas, densidade, água, alimentação e destino precisam ser conhecidos. O veículo deve ser adequado à espécie, permitir ventilação e reduzir risco de queda, esmagamento e fuga.",
      },
      {
        h: "Manejo e formação de grupos",
        p: "Equipe treinada, condução calma, piso seguro e rampas adequadas reduzem estresse. Misturar grupos incompatíveis aumenta disputas. Tempos de espera devem ser minimizados e observados.",
      },
      {
        h: "Documentação e biosseguridade",
        p: "Confira identificação, GTA e demais documentos antes de carregar. Limpeza, desinfecção e controle do fluxo do veículo reduzem risco sanitário. Em exportação, requisitos adicionais do destino e do ponto de saída se aplicam.",
      },
      {
        h: "Plano de contingência",
        p: "Defina contatos, rota alternativa e procedimento para atraso, acidente, falha mecânica ou animal enfermo. Registre ocorrências e comunique rapidamente o responsável veterinário. Bem-estar e conformidade precisam permanecer durante toda a jornada.",
      },
    ],
    referencias: [
      "Exportação de animais e produtos de origem animal — MAPA",
      "Manual do Vigiagro — MAPA",
      "Guia de Trânsito Animal — MAPA",
    ],
  },
];

export function getArtigo(slug: string) {
  return artigos.find((a) => a.slug === slug);
}
