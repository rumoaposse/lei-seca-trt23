/* ==========================================================================
   Lei Seca TRT 23 — Reforço Prioritário dos 6 Assuntos com Erro no TEC
   Nível Superior FCC (AJAJ + TJAA) • Baseado em Fontes Oficiais (.gov.br / .jus.br)
   ========================================================================== */

(function (global) {
  'use strict';

  const U = (global.LeiSeca && global.LeiSeca.OFFICIAL_URLS) || {};
  const CF = U.cf || 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
  const CLT = U.clt || 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm';
  const L11419 = U.l11419 || 'https://www.planalto.gov.br/ccivil_03/leis/l11419.htm';

  const TEC_PRIORITY_METAS = [
    {
      id: 'tec-p1',
      code: 'TEC 0%',
      block: 3,
      blockName: 'Erros do TEC (Prioridade)',
      blockShort: 'TEC • 0%',
      cargo: 'AJAJ + TJAA',
      law: 'Lei nº 11.419/2006 — Processo Eletrônico',
      part: 'Reforço TEC',
      title: 'Informatização do Processo Judicial (arts. 1º a 22) — DJE, portal 10 dias corridos, peticionamento até 24h e indisponibilidade.',
      articles: 'Arts. 1º a 22',
      summary: 'Reforço direto do seu relatório TEC (0%): prazos eletrônicos, intimações e preservação de documentos.',
      planaltoUrl: L11419,
      keywords: 'lei 11419 informatizacao processo judicial eletronico dje 10 dias corridos indisponibilidade assinatura',
      isBuiltIn: true,
      isTecPriority: true,
      order: 141
    },
    {
      id: 'tec-p2',
      code: 'TEC 0%',
      block: 3,
      blockName: 'Erros do TEC (Prioridade)',
      blockShort: 'TEC • 0%',
      cargo: 'AJAJ + TJAA',
      law: 'CLT — Atos, Termos e Prazos Processuais',
      part: 'Reforço TEC',
      title: 'Arts. 770 a 782 da CLT — Horário dos atos (6h às 20h), contagem em dias úteis, prorrogação e recesso (20/dez a 20/jan).',
      articles: 'Arts. 770 a 782 CLT',
      summary: 'Reforço direto do seu relatório TEC (0%): regras de horário, penhora em feriado, dias úteis e suspensão de prazos.',
      planaltoUrl: CLT + '#art770',
      keywords: 'atos termos prazos processuais 770 774 775 775-a 782 clt dias uteis recesso 20 dezembro 20 janeiro penhora domingo',
      isBuiltIn: true,
      isTecPriority: true,
      order: 142
    },
    {
      id: 'tec-p3',
      code: 'TEC 0%',
      block: 3,
      blockName: 'Erros do TEC (Prioridade)',
      blockShort: 'TEC • 0%',
      cargo: 'AJAJ + TJAA',
      law: 'Procedimentos Especiais Trabalhistas',
      part: 'Reforço TEC',
      title: 'Inquérito para Falta Grave (arts. 853–855), Acordo Extrajudicial (arts. 855-B a 855-E) e Ação Rescisória (art. 836 CLT).',
      articles: 'Arts. 836, 853–855-E CLT',
      summary: 'Reforço direto do seu relatório TEC (0%): prazo decadencial de 30 dias, 6 testemunhas, acordo extrajudicial e depósito prévio.',
      planaltoUrl: CLT + '#art853',
      keywords: 'procedimentos especiais trabalhistas inquerito falta grave 853 30 dias 6 testemunhas acordo extrajudicial 855-b 855-e acao rescisoria 836 deposito 20',
      isBuiltIn: true,
      isTecPriority: true,
      order: 143
    },
    {
      id: 'tec-p4',
      code: 'TEC 0%',
      block: 1,
      blockName: 'Erros do TEC (Prioridade)',
      blockShort: 'TEC • 0%',
      cargo: 'AJAJ + TJAA',
      law: 'CF/88 — Organização dos Poderes',
      part: 'Reforço TEC',
      title: 'Arts. 44 a 135 da CF/88 — CPI, imunidades parlamentares, TCU, Presidente, CNJ, STF, STJ, Justiça do Trabalho e Funções Essenciais.',
      articles: 'Arts. 44 a 135 CF/88',
      summary: 'Reforço direto do seu relatório TEC (0%): pegadinhas FCC sobre Legislativo, Executivo, Judiciário e MP/AGU/DP.',
      planaltoUrl: CF + '#art44',
      keywords: 'organizacao poderes 44 135 cpi imunidade parlamentar tcu presidente judiciario cnj stf stj tst trt csjt mp agu defensoria',
      isBuiltIn: true,
      isTecPriority: true,
      order: 144
    },
    {
      id: 'tec-p5',
      code: 'TEC 0%',
      block: 1,
      blockName: 'Erros do TEC (Prioridade)',
      blockShort: 'TEC • 0%',
      cargo: 'AJAJ + TJAA',
      law: 'CF/88 — Ordem Social',
      part: 'Reforço TEC',
      title: 'Arts. 193 a 232 da CF/88 — Seguridade Social, Saúde (SUS), Previdência, Assistência, Educação, Meio Ambiente, Família e Idoso.',
      articles: 'Arts. 193 a 232 CF/88',
      summary: 'Reforço direto do seu relatório TEC (0%): precedência da fonte de custeio, noventena, BPC, SUS, EIA e gratuidade aos 65 anos.',
      planaltoUrl: CF + '#art193',
      keywords: 'ordem social 193 232 seguridade social custeio noventena saude sus previdencia assistencia bpc educacao meio ambiente familia idoso indios',
      isBuiltIn: true,
      isTecPriority: true,
      order: 145
    },
    {
      id: 'tec-p6',
      code: 'TEC 34%',
      block: 1,
      blockName: 'Erros do TEC (Prioridade)',
      blockShort: 'TEC • 34%',
      cargo: 'AJAJ + TJAA',
      law: 'CF/88 — Direitos e Garantias Fundamentais',
      part: 'Reforço TEC',
      title: 'Arts. 5º a 17 da CF/88 — Reserva jurisdicional, remédios, direitos trabalhistas, nacionalidade (EC 131/23) e direitos políticos.',
      articles: 'Arts. 5º a 17 CF/88',
      summary: 'Reforço direto do seu relatório TEC (34%): armadilhas compostas nível superior FCC em Direitos Fundamentais.',
      planaltoUrl: CF + '#art5',
      keywords: 'direitos garantias fundamentais 5 17 remedios constitucionais nacionalidade ec 131 direitos politicos partidos sociais',
      isBuiltIn: true,
      isTecPriority: true,
      order: 146
    }
  ];

  function tq(id, metaId, block, law, ref, stmt, ans, trap, wrong, right, literal, tip, url) {
    return {
      id, metaId, block, law,
      discipline: 'Erros do TEC (Prioridade)',
      level: 'Nível Superior FCC',
      sourceType: 'Lei Seca',
      sourceUrl: url || CF,
      articleRef: ref,
      statement: stmt,
      answer: ans,
      trapType: trap,
      wrongSnippet: wrong || '',
      correctSnippet: right || '',
      literalText: literal,
      tip: tip || ''
    };
  }

  const TEC_PRIORITY_QUESTIONS = [
    /* ================= 1. LEI 11.419/2006 (TEC 0%) ================= */
    tq('tp1-1','tec-p1',3,'Lei 11.419/06','Art. 4º, §§ 3º e 4º',
      'No Diário da Justiça Eletrônico (Lei nº 11.419/2006), considera-se data da publicação o dia da disponibilização da informação no DJE, iniciando-se o prazo processual no primeiro dia útil seguinte.',
      false,'Marco de publicação deslocado (Clássica FCC)',
      'o dia da disponibilização da informação no DJE',
      'o primeiro dia útil seguinte ao da disponibilização (e o prazo começa no primeiro dia útil seguinte à publicação!)',
      'Lei 11.419/06, Art. 4º, § 3º: data da publicação = primeiro dia útil seguinte ao da disponibilização no DJE; § 4º: prazos processuais têm início no primeiro dia útil que seguir ao considerado como data da publicação.',
      'Escadinha obrigatória da 11.419: Dia D = Disponibilização → Dia D+1 útil = Publicação → Dia D+2 útil = Início da contagem do prazo!',L11419),

    tq('tp1-2','tec-p1',3,'Lei 11.419/06','Art. 5º, §§ 1º e 3º',
      'Nas intimações feitas em portal eletrônico próprio para quem se cadastrou na forma da Lei nº 11.419/2006, a consulta deverá ocorrer em até dez dias úteis contados do envio, sob pena de ciência tácita.',
      false,'Tipo de prazo trocado (Corridos × Úteis)',
      'dez dias úteis',
      'dez dias corridos',
      'Lei 11.419/06, Art. 5º, § 3º: a consulta ao portal eletrônico deve ser feita em até 10 dias corridos contados da data do envio da intimação, considerando-se automaticamente realizada no término desse prazo.',
      'Pegadinha nº 1 da Lei 11.419! Apesar de os prazos processuais serem em dias úteis, o prazo de ciência tácita no portal é de 10 DIAS CORRIDOS!',L11419),

    tq('tp1-3','tec-p1',3,'Lei 11.419/06','Art. 5º, § 2º',
      'Se a consulta à intimação eletrônica em portal próprio ocorrer em dia não útil, a intimação será considerada como realizada no primeiro dia útil seguinte.',
      true,'Literalidade fiel (Art. 5º, § 2º)','','considerada realizada no primeiro dia útil seguinte',
      'Lei 11.419/06, Art. 5º, § 2º: nos casos em que a consulta se dê em dia não útil, a intimação será considerada como realizada no primeiro dia útil seguinte.',
      'Se o advogado abrir a intimação no sábado, considera-se intimado na segunda-feira útil (e o prazo começa a correr na terça)!',L11419),

    tq('tp1-4','tec-p1',3,'Lei 11.419/06','Art. 10, §§ 1º e 2º',
      'Quando o ato processual tiver que ser praticado em determinado prazo por meio de petição eletrônica, serão considerados tempestivos os efetivados até as 24 horas do último dia; e, se o sistema do Poder Judiciário tornar-se indisponível por motivo técnico, o prazo fica automaticamente prorrogado para o primeiro dia útil seguinte à resolução do problema.',
      true,'Assertiva composta fiel (Art. 10, §§ 1º e 2º)','','até as 24 horas do último dia [...] automaticamente prorrogado para o 1º dia útil seguinte',
      'Lei 11.419/06, Art. 10, § 1º (tempestivos até 24h do último dia) e § 2º (indisponibilidade por motivo técnico prorroga automaticamente para o primeiro dia útil seguinte à resolução).',
      'Atenção: a prorrogação automática do § 2º aplica-se à indisponibilidade do sistema do PODER JUDICIÁRIO (não à falha na internet particular do advogado!).',L11419),

    tq('tp1-5','tec-p1',3,'Lei 11.419/06','Art. 11, § 3º',
      'Os originais dos documentos digitalizados juntados ao processo eletrônico deverão ser preservados pelo seu detentor até o trânsito em julgado da sentença ou, quando admitida, até o final do prazo para interposição de ação rescisória.',
      true,'Literalidade fiel (Art. 11, § 3º)','','até o trânsito em julgado ou até o final do prazo para ação rescisória',
      'Lei 11.419/06, Art. 11, § 3º: os originais dos documentos digitalizados deverão ser preservados pelo seu detentor até o trânsito em julgado da sentença ou, quando admitida, até o final do prazo para propositura de ação rescisória.',
      'Cuidado com pegadinhas que dizem "até a prolação da sentença" ou "por cinco anos": a regra é trânsito em julgado OU fim do prazo da rescisória (2 anos)!',L11419),

    tq('tp1-6','tec-p1',3,'Lei 11.419/06','Art. 6º e Art. 9º',
      'Na Lei nº 11.419/2006, as citações em processos criminais e infracionais podem ser feitas por meio eletrônico sempre que o réu possuir cadastro prévio no portal do tribunal.',
      false,'Exceção legal ignorada (Art. 6º)',
      'as citações em processos criminais e infracionais podem ser feitas por meio eletrônico',
      'Observadas as formas do art. 5º, as citações, INCLUSIVE da Fazenda Pública, EXCETO dos Direitos Processuais Criminal e Infracional, poderão ser feitas por meio eletrônico',
      'Lei 11.419/06, Art. 6º: permite citação eletrônica (inclusive da Fazenda Pública), excetuando expressamente os Direitos Processuais Criminal e Infracional, desde que a íntegra dos autos seja acessível ao citando.',
      'Guarde o binômio do Art. 6º: INCLUI Fazenda Pública | EXCLUI Criminal e Infracional!',L11419),

    tq('tp1-7','tec-p1',3,'Lei 11.419/06','Art. 11, § 1º',
      'Os extratos digitais e os documentos digitalizados e juntados aos autos pelos órgãos da Justiça, pelo Ministério Público, pelos procuradores e advogados públicos ou privados têm a mesma força probante dos originais, ressalvada a alegação motivada e fundamentada de adulteração antes ou durante o processo de digitalização.',
      true,'Literalidade fiel (Art. 11, § 1º)','','mesma força probante dos originais, ressalvada alegação motivada de adulteração',
      'Lei 11.419/06, Art. 11, § 1º: equipara a força probante dos documentos digitalizados à dos originais, ressalvada a arguição motivada e fundamentada de adulteração.',
      'A arguição de falsidade do documento original será processada eletronicamente na forma da lei processual (§ 2º).',L11419),

    /* ================= 2. ATOS, TERMOS E PRAZOS CLT 770–782 (TEC 0%) ================= */
    tq('tp2-1','tec-p2',3,'CLT (Processo)','Art. 770, caput e parágrafo único',
      'Os atos processuais trabalhistas serão públicos, salvo quando o contrário determinar o interesse social, e realizar-se-ão nos dias úteis das 6 às 20 horas; contudo, a penhora poderá realizar-se em domingo ou dia feriado mediante autorização expressa do juiz ou presidente.',
      true,'Assertiva composta fiel (Art. 770 CLT)','','das 6 às 20 horas [...] penhora em domingo/feriado mediante autorização expressa',
      'CLT, Art. 770: atos públicos (salvo interesse social), em dias úteis das 6h às 20h; parágrafo único: penhora em domingo ou feriado mediante autorização expressa do juiz ou presidente.',
      'Horário na CLT = 6h às 20h (igual ao Art. 212 do CPC!). Penhora em domingo/feriado exige AUTORIZAÇÃO EXPRESSA do juiz!',CLT),

    tq('tp2-2','tec-p2',3,'CLT (Processo)','Art. 774, parágrafo único',
      'Quando a intimação trabalhista tiver lugar na sexta-feira, ou a publicação com efeito de intimação for feita nesse dia, o prazo judicial será contado a partir do sábado imediatamente seguinte.',
      false,'Regra de início de prazo trocada (Súmula 262 + Art. 774)',
      'a partir do sábado imediatamente seguinte',
      'a partir da segunda-feira imediata, salvo se não houver expediente, caso em que começará no dia útil que se seguir',
      'CLT, Art. 774, parágrafo único: tratando-se de notificação postal, no caso de não ser encontrado o destinatário ou recusa de recebimento, o Correio ficará obrigado, sob pena de responsabilidade do servidor, a devolvê-la no prazo de 48 horas. (E Súmula 262, I TST: intimada na sexta-feira, o prazo começa na segunda-feira imediata!).',
      'Duas regras de ouro nos arts. 774–775: intimação na sexta = prazo começa na SEGUNDA útil; devolução pelo Correio sem entrega = 48 horas!',CLT),

    tq('tp2-3','tec-p2',3,'CLT (Processo)','Art. 775, caput e §§ 1º e 2º',
      'Na CLT, os prazos processuais contam-se em dias úteis, excluindo-se o dia do começo e incluindo-se o do vencimento, podendo ser prorrogados pelo tempo estritamente necessário pelo juiz ou em virtude de força maior devidamente comprovada.',
      true,'Literalidade fiel (Art. 775 CLT)','','dias úteis [...] prorrogados pelo tempo estritamente necessário',
      'CLT, Art. 775: prazos contados em dias úteis, com exclusão do dia do começo e inclusão do vencimento; § 1º: podem ser prorrogados pelo tempo estritamente necessário quando o juízo entender necessário ou em virtude de força maior devidamente comprovada.',
      'Incumbe ao juízo, ainda, dilatar os prazos processuais e alterar a ordem de produção dos meios de prova adequando-os às necessidades do conflito (§ 2º).',CLT),

    tq('tp2-4','tec-p2',3,'CLT (Processo)','Art. 775-A, caput e §§ 1º e 2º',
      'Suspende-se o curso do prazo processual trabalhista nos dias compreendidos entre 20 de dezembro e 20 de janeiro, inclusive, período durante o qual não se realizarão audiências nem sessões de julgamento, embora os juízes, o Ministério Público, a Defensoria e os auxiliares da Justiça continuem exercendo suas atribuições.',
      true,'Literalidade fiel (Art. 775-A CLT)','','20 de dezembro e 20 de janeiro, inclusive [...] sem audiências nem sessões',
      'CLT, Art. 775-A: suspende o curso do prazo processual entre 20/dez e 20/jan, inclusive; § 1º: ressalvadas férias individuais e feriados, juízes, MP, Defensoria, Advocacia Pública e auxiliares exercem atribuições; § 2º: não se realizam audiências nem sessões de julgamento.',
      'Atenção: o recesso de 20/dez a 20/jan SUSPENDE os prazos (não interrompe!) e veda audiências e sessões de julgamento!',CLT),

    tq('tp2-5','tec-p2',3,'CLT (Processo)','Art. 775-A vs Art. 775',
      'O período compreendido entre 20 de dezembro e 20 de janeiro interrompe o curso dos prazos processuais trabalhistas, recomeçando a contagem por inteiro no primeiro dia útil após 20 de janeiro.',
      false,'Instituto irmão trocado (Suspende × Interrompe)',
      'interrompe o curso dos prazos [...] recomeçando a contagem por inteiro',
      'suspende o curso do prazo processual (retoma de onde parou!)',
      'CLT, Art. 775-A: suspende-se o curso do prazo processual nos dias compreendidos entre 20 de dezembro e 20 de janeiro, inclusive.',
      'Pegadinha clássica FCC! Recesso forense SUSPENDE (pausa e retoma de onde parou); Embargos de Declaração INTERROMPEM (zeram)!',CLT),

    tq('tp2-6','tec-p2',3,'CLT (Processo)','Art. 777 e Art. 778',
      'Os documentos juntados aos autos físicos trabalhistas poderão ser desentranhados antes do término do processo, independentemente de despacho judicial, bastando requerimento simples do advogado.',
      false,'Regra invertida (Art. 780 CLT)',
      'independentemente de despacho judicial',
      'Os documentos juntos aos autos poderão ser desentranhados somente depois de findo o processo, ficando traslado',
      'CLT, Art. 780: os documentos juntos aos autos poderão ser desentranhados somente depois de findo o processo, ficando traslado.',
      'Literalidade seca do Art. 780 CLT: desentranhamento só DEPOIS de findo o processo, ficando TRASLADO (cópia) nos autos!',CLT),

    tq('tp2-7','tec-p2',3,'CLT (Processo)','Art. 771 e Art. 773',
      'Os atos e termos processuais poderão ser escritos a tinta, datilografados ou a carimbo, e os termos relativos ao movimento dos processos constarão de simples notas, datadas e rubricadas pelos secretários ou escrivães.',
      true,'Literalidade fiel (Arts. 771 e 773 CLT)','','escritos a tinta, datilografados ou a carimbo [...] notas datadas e rubricadas',
      'CLT, Art. 771 e Art. 773: regulamentam a forma dos atos e termos processuais trabalhistas (hoje complementados pelo PJe).',
      'A FCC ainda cobra a literalidade seca dos arts. 771–773 da CLT!',CLT),

    /* ================= 3. PROCEDIMENTOS ESPECIAIS TRABALHISTAS (TEC 0%) ================= */
    tq('tp3-1','tec-p3',3,'CLT (Processo)','Art. 853 CLT + Súmula 403 STF',
      'Para a instauração de inquérito para apuração de falta grave contra empregado garantido com estabilidade, o empregador apresentará reclamação por escrito à Vara do Trabalho dentro de trinta dias, contados da data da suspensão do empregado, tratando-se de prazo decadencial.',
      true,'Literalidade fiel (Art. 853 CLT)','','por escrito [...] trinta dias contados da suspensão [...] prazo decadencial',
      'CLT, Art. 853: o empregador apresentará reclamação por escrito dentro de 30 dias contados da data da suspensão do empregado (prazo de DECADÊNCIA — Súmula 403 STF e Súmula 62 TST).',
      'Detalhes cobrados pela FCC no Inquérito de Falta Grave: petição obrigatoriamente POR ESCRITO (não admite verbal!), prazo de 30 dias DECADENCIAL, até 6 TESTEMUNHAS por parte (Art. 821 CLT)!',CLT),

    tq('tp3-2','tec-p3',3,'CLT (Processo)','Art. 853 e Art. 821 CLT',
      'No inquérito para apuração de falta grave, o prazo de trinta dias contados da suspensão do empregado é prescricional, podendo cada parte indicar até o máximo de três testemunhas.',
      false,'Duas pegadinhas cirúrgicas (Decadência + 6 testemunhas)',
      'prescricional [...] máximo de três testemunhas',
      'prazo DECADENCIAL [...] máximo de SEIS testemunhas para cada parte',
      'CLT, Art. 821: cada uma das partes não poderá indicar mais de 3 testemunhas, salvo quando se tratar de inquérito, caso em que esse número poderá ser elevado a 6.',
      'Escada das testemunhas na CLT: Sumaríssimo = 2 | Ordinário = 3 | Inquérito para apuração de falta grave = 6!',CLT),

    tq('tp3-3','tec-p3',3,'CLT (Processo)','Art. 855-B, caput e §§ 1º e 2º',
      'O processo de jurisdição voluntária para homologação de acordo extrajudicial terá início por petição conjunta, sendo obrigatória a representação das partes por advogados distintos, facultado ao trabalhador ser assistido pelo advogado do sindicato de sua categoria.',
      true,'Literalidade fiel (Art. 855-B CLT)','','petição conjunta, advogados distintos, facultada assistência pelo advogado do sindicato',
      'CLT, Art. 855-B: início por petição conjunta; obrigatória representação por advogado (§ 1º: vedado advogado comum); § 2º: faculta-se ao trabalhador ser assistido pelo advogado do sindicato de sua categoria.',
      'Atenção: NÃO cabe jus postulandi no acordo extrajudicial, e as partes NÃO podem ter o mesmo advogado!',CLT),

    tq('tp3-4','tec-p3',3,'CLT (Processo)','Art. 855-D e Art. 855-E',
      'No processo de homologação de acordo extrajudicial, o juiz analisará o acordo no prazo de quinze dias a contar da distribuição da petição, sendo facultativa a designação de audiência; e a petição suspende o prazo prescricional apenas quanto aos direitos nela especificados.',
      true,'Assertiva composta fiel (Arts. 855-D e 855-E CLT)','','prazo de 15 dias [...] audiência facultativa [...] suspende prescrição apenas dos direitos especificados',
      'CLT, Art. 855-D (15 dias para analisar, designar audiência se entender necessário e proferir sentença) e Art. 855-E (suspende o prazo prescricional da ação quanto aos direitos nela especificados).',
      'Cuidado: Art. 855-E SUSPENDE (não interrompe!) a prescrição, e APENAS quanto aos direitos especificados na petição (volta a fluir no dia útil seguinte ao trânsito em julgado da decisão que negar a homologação)!',CLT),

    tq('tp3-5','tec-p3',3,'CLT (Processo)','Art. 855-E, caput',
      'A protocolização da petição de homologação de acordo extrajudicial interrompe o prazo prescricional em relação a todos os direitos decorrentes do contrato de trabalho.',
      false,'Duas pegadinhas cirúrgicas (Suspende + Apenas especificados)',
      'interrompe [...] em relação a todos os direitos',
      'suspende o prazo prescricional apenas quanto aos direitos nela especificados',
      'CLT, Art. 855-E: a petição de homologação de acordo extrajudicial suspende o prazo prescricional da ação quanto aos direitos nela especificados.',
      'A FCC ama trocar "suspende" por "interrompe" e ampliar para "todos os direitos"!',CLT),

    tq('tp3-6','tec-p3',3,'CLT (Processo)','Art. 836, caput',
      'A ação rescisória na Justiça do Trabalho está sujeita ao depósito prévio de 20% do valor da causa, salvo prova de miserabilidade jurídica do autor.',
      true,'Literalidade fiel (Art. 836 CLT)','','depósito prévio de 20% do valor da causa, salvo prova de miserabilidade',
      'CLT, Art. 836: admite ação rescisória sujeita ao depósito prévio de 20% do valor da causa, salvo prova de miserabilidade jurídica do autor.',
      'Compare com o CPC! Na CLT (Art. 836) o depósito prévio da Ação Rescisória é de 20% (no CPC Art. 968, II é de 5%)!',CLT),

    tq('tp3-7','tec-p3',3,'CLT / Súmula 379 TST','Inquérito Falta Grave — Dirigente Sindical',
      'Segundo a Súmula nº 379 do TST, o dirigente sindical somente poderá ser dispensado por falta grave mediante a apuração em inquérito judicial, inteligência dos arts. 494 e 543, § 3º, da CLT.',
      true,'Literalidade fiel (Súmula 379 TST)','','somente mediante apuração em inquérito judicial',
      'Súmula 379 TST: o dirigente sindical somente poderá ser dispensado por falta grave mediante a apuração em inquérito judicial.',
      'Atenção: empregado da CIPA e gestante NÃO precisam de inquérito judicial para dispensa por justa causa — o inquérito judicial obrigatório é para DIRIGENTE SINDICAL (e decenal/membro do CNPS/CCP)!',CLT),

    /* ================= 4. ORGANIZAÇÃO DOS PODERES — CF 44–135 (TEC 0%) ================= */
    tq('tp4-1','tec-p4',1,'CF/88','Art. 58, § 3º (CPIs)',
      'As comissões parlamentares de inquérito, que terão poderes de investigação próprios das autoridades judiciais, serão criadas mediante requerimento de um terço dos membros da Câmara ou do Senado, para apuração de fato determinado e por prazo certo, sendo suas conclusões, se for o caso, encaminhadas ao Ministério Público para que promova a responsabilidade civil ou criminal dos infratores.',
      true,'Literalidade fiel (Art. 58, § 3º CF)','','um terço dos membros [...] fato determinado e prazo certo [...] encaminhadas ao MP',
      'CF/88, Art. 58, § 3º: CPIs criadas por 1/3 dos membros, fato determinado, prazo certo; conclusões encaminhadas ao MP.',
      'CPI NÃO julga nem aplica penas, e NÃO pode determinar interceptação telefônica, busca domiciliar ou prisão (salvo flagrante) — reserva de jurisdição!',CF),

    tq('tp4-2','tec-p4',1,'CF/88','Art. 53, §§ 2º e 3º (Imunidades)',
      'Desde a expedição do diploma, os membros do Congresso Nacional não poderão ser presos, salvo em flagrante de crime inafiançável, caso em que os autos serão remetidos dentro de vinte e quatro horas à Casa respectiva, para que, pelo voto da maioria de seus membros, resolva sobre a prisão.',
      true,'Literalidade fiel (Art. 53, § 2º CF)','','desde a expedição do diploma [...] flagrante de crime inafiançável [...] 24 horas [...] maioria de seus membros',
      'CF/88, Art. 53, § 2º: imunidade formal contra prisão a partir da expedição do diploma (salvo flagrante inafiançável, autos em 24h à Casa, maioria absoluta).',
      'Atenção ao marco inicial: Imunidade formal e foro no STF começam da EXPEDIÇÃO DO DIPLOMA (não da posse!).',CF),

    tq('tp4-3','tec-p4',1,'CF/88','Art. 64, §§ 1º e 2º',
      'Se o Presidente da República solicitar urgência para apreciação de projetos de sua iniciativa, a Câmara dos Deputados e o Senado Federal deverão manifestar-se, sucessivamente, em até quarenta e cinco dias cada Casa, sob pena de sobrestamento das demais deliberações legislativas, com exceção das que tenham prazo constitucional determinado.',
      true,'Literalidade fiel (Art. 64, §§ 1º e 2º CF)','','45 dias cada Casa [...] sobrestamento (exceto prazo constitucional determinado)',
      'CF/88, Art. 64, §§ 1º e 2º: urgência constitucional (45 + 45 dias + 10 dias para emendas do Senado na Câmara = 100 dias). Não se aplica a projetos de código (§ 4º)!',
      'Pegadinha FCC: o regime de urgência do Art. 64 NÃO se aplica aos projetos de CÓDIGO (§ 4º)!',CF),

    tq('tp4-4','tec-p4',1,'CF/88','Art. 71, § 3º (TCU)',
      'As decisões do Tribunal de Contas da União de que resulte imputação de débito ou multa terão eficácia de título executivo.',
      true,'Literalidade fiel (Art. 71, § 3º CF)','','eficácia de título executivo',
      'CF/88, Art. 71, § 3º: as decisões do Tribunal de que resulte imputação de débito ou multa terão eficácia de título executivo.',
      'Título executivo EXTRAJUDICIAL — mas o próprio TCU NÃO executa suas multas (quem executa é o ente público beneficiário / AGU)!',CF),

    tq('tp4-5','tec-p4',1,'CF/88','Art. 86, § 1º e § 2º',
      'Recebida a denúncia ou queixa-crime pelo STF nas infrações penais comuns, ou instaurado o processo pelo Senado nos crimes de responsabilidade, o Presidente da República ficará suspenso de suas funções pelo prazo máximo de cento e oitenta dias; se o julgamento não estiver concluído nesse prazo, cessará o afastamento, sem prejuízo do regular prosseguimento do processo.',
      true,'Literalidade fiel (Art. 86, §§ 1º e 2º CF)','','suspenso por até 180 dias [...] cessará o afastamento, sem prejuízo do processo',
      'CF/88, Art. 86, §§ 1º e 2º: afastamento máximo de 180 dias; findo o prazo sem conclusão, cessa o afastamento sem arquivar o processo.',
      'Atenção: não ocorre arquivamento após 180 dias — apenas CESSA O AFASTAMENTO e o processo continua!',CF),

    tq('tp4-6','tec-p4',1,'CF/88','Art. 103-B, § 4º (CNJ)',
      'Compete ao Conselho Nacional de Justiça o controle da atuação administrativa, financeira e jurisdicional do Poder Judiciário, podendo rever decisões judiciais de magistrados de primeiro grau.',
      false,'Competência inexistente no CNJ',
      'e jurisdicional [...] podendo rever decisões judiciais',
      'controle apenas da atuação ADMINISTRATIVA e FINANCEIRA e do cumprimento dos deveres funcionais dos juízes (NÃO tem função jurisdicional!)',
      'CF/88, Art. 103-B, § 4º: compete ao CNJ o controle da atuação administrativa e financeira do Poder Judiciário e do cumprimento dos deveres funcionais dos juízes.',
      'O CNJ é órgão do Poder Judiciário, mas NÃO exerce jurisdição e NÃO reforma sentenças/acórdãos!',CF),

    tq('tp4-7','tec-p4',1,'CF/88','Art. 134, §§ 2º e 4º (Defensoria Pública)',
      'Às Defensorias Públicas Estaduais são asseguradas autonomia funcional e administrativa e a iniciativa de sua proposta orçamentária, aplicando-se à Defensoria Pública os princípios institucionais da unidade, da indivisibilidade e da independência funcional.',
      true,'Literalidade fiel (Art. 134, §§ 2º e 4º CF)','','autonomia funcional e administrativa [...] unidade, indivisibilidade e independência funcional',
      'CF/88, Art. 134, §§ 2º e 4º (EC 80/2014): autonomia funcional/administrativa, iniciativa orçamentária e princípios UNI-IN-IN.',
      'A Defensoria Pública compartilha com o MP os mesmos 3 princípios institucionais (unidade, indivisibilidade e independência funcional)!',CF),

    /* ================= 5. ORDEM SOCIAL — CF 193–232 (TEC 0%) ================= */
    tq('tp5-1','tec-p5',1,'CF/88','Art. 194, parágrafo único',
      'A seguridade social tem como objetivos constitucionais, entre outros, a universalidade da cobertura e do atendimento, a irredutibilidade do valor dos benefícios e a equidade na forma de participação no custeio.',
      true,'Literalidade fiel (Art. 194, parágrafo único CF)','','universalidade, irredutibilidade e equidade no custeio',
      'CF/88, Art. 194, parágrafo único: lista os 7 objetivos da Seguridade Social (universalidade, uniformidade/equivalência urbano-rural, seletividade/distributividade, irredutibilidade, equidade no custeio, diversidade da base de financiamento e gestão quadripartite).',
      'Atenção à gestão democrática (inciso VII): caráter QUADRIPARTITE — trabalhadores, empregadores, aposentados e Governo!',CF),

    tq('tp5-2','tec-p5',1,'CF/88','Art. 195, § 5º (Precedência do Custeio)',
      'Nenhum benefício ou serviço da seguridade social poderá ser criado, majorado ou estendido sem a correspondente fonte de custeio total.',
      true,'Literalidade fiel (Art. 195, § 5º CF)','','correspondente fonte de custeio total',
      'CF/88, Art. 195, § 5º: regra da contrapartida (precedência da fonte de custeio total) para criar, majorar ou estender benefício/serviço da seguridade.',
      'Cuidado com pegadinhas que dizem "custeio parcial" ou "apenas para benefícios previdenciários" — vale para TODA a seguridade e exige custeio TOTAL!',CF),

    tq('tp5-3','tec-p5',1,'CF/88','Art. 199, §§ 1º e 2º (Saúde)',
      'As instituições privadas poderão participar de forma complementar do Sistema Único de Saúde, tendo preferência as entidades filantrópicas e as sem fins lucrativos, sendo permitida a destinação de recursos públicos para auxílios ou subvenções às instituições privadas com fins lucrativos.',
      false,'Vedação invertida na 2ª parte (Art. 199, § 2º)',
      'sendo permitida a destinação de recursos públicos [...] com fins lucrativos',
      'É VEDADA a destinação de recursos públicos para auxílios ou subvenções às instituições privadas com fins lucrativos',
      'CF/88, Art. 199, § 1º (participação complementar com preferência a filantrópicas/sem fins lucrativos) e § 2º (vedada destinação de recursos públicos para auxílios ou subvenções às privadas com fins lucrativos).',
      'Clássica da FCC! A 1ª metade está certa; a 2ª inverte a vedação absoluta do § 2º!',CF),

    tq('tp5-4','tec-p5',1,'CF/88','Art. 203, caput e V (Assistência Social)',
      'A assistência social será prestada a quem dela necessitar, independentemente de contribuição à seguridade social, garantindo um salário mínimo de benefício mensal à pessoa com deficiência e ao idoso que comprovem não possuir meios de prover à própria manutenção ou de tê-la provida por sua família.',
      true,'Literalidade fiel (Art. 203, caput e V CF)','','independentemente de contribuição [...] um salário mínimo mensal (BPC/LOAS)',
      'CF/88, Art. 203: assistência social independe de contribuição (diferente da previdência!) e garante 1 salário mínimo mensal (BPC) à PcD e ao idoso hipossuficientes.',
      'Compare o tripé da Seguridade: Saúde = direito de TODOS; Previdência = CONTRIBUTIVA; Assistência = a quem NECESSITAR (sem contribuição)!',CF),

    tq('tp5-5','tec-p5',1,'CF/88','Art. 208, I (Educação)',
      'O dever do Estado com a educação será efetivado mediante a garantia de educação básica obrigatória e gratuita dos quatro aos dezessete anos de idade, assegurada inclusive sua oferta gratuita para todos os que a ela não tiveram acesso na idade própria.',
      true,'Literalidade fiel (Art. 208, I CF)','','dos 4 aos 17 anos de idade, inclusive para quem não teve acesso na idade própria',
      'CF/88, Art. 208, I (EC 59/2009): educação básica obrigatória e gratuita dos 4 aos 17 anos de idade.',
      'Pegadinha clássica: não é "dos 6 aos 14 anos" — hoje é dos 4 AOS 17 ANOS (pré-escola + fundamental + médio)!',CF),

    tq('tp5-6','tec-p5',1,'CF/88','Art. 225, §§ 3º e 4º (Meio Ambiente)',
      'As condutas e atividades consideradas lesivas ao meio ambiente sujeitarão os infratores, pessoas físicas ou jurídicas, a sanções penais e administrativas, independentemente da obrigação de reparar os danos causados.',
      true,'Literalidade fiel (Art. 225, § 3º CF)','','pessoas físicas ou jurídicas [...] sanções penais e administrativas, independentemente da reparação',
      'CF/88, Art. 225, § 3º: consagra a tríplice responsabilização ambiental (penal, administrativa e civil), inclusive para PESSOAS JURÍDICAS!',
      'Atenção ao § 4º (Patrimônio Nacional): Floresta Amazônica, Mata Atlântica, Serra do Mar, PANTANAL MATO-GROSSENSE (atenção: TRT-23 é MT!) e Zona Costeira! Cerrado e Caatinga NÃO estão listados no § 4º!',CF),

    tq('tp5-7','tec-p5',1,'CF/88','Art. 225, § 4º (Pegadinha TRT-23/MT!)',
      'A Floresta Amazônica brasileira, a Mata Atlântica, a Serra do Mar, o Pantanal Mato-Grossense, o Cerrado e a Zona Costeira são expressamente declarados patrimônio nacional no art. 225, § 4º, da Constituição Federal.',
      false,'Bioma acrescentado indevidamente (Clássica FCC!)',
      'o Cerrado',
      'o Art. 225, § 4º lista apenas: Floresta Amazônica, Mata Atlântica, Serra do Mar, Pantanal Mato-Grossense e Zona Costeira (NÃO inclui Cerrado nem Caatinga!)',
      'CF/88, Art. 225, § 4º: são patrimônio nacional a Floresta Amazônica brasileira, a Mata Atlântica, a Serra do Mar, o Pantanal Mato-Grossense e a Zona Costeira.',
      'Campeã de provas no Centro-Oeste! O Pantanal Mato-Grossense ESTÁ no § 4º, mas o Cerrado e a Caatinga NÃO constam no texto constitucional!',CF),

    /* ================= 6. DIREITOS E GARANTIAS FUNDAMENTAIS — CF 5º–17 (TEC 34%) ================= */
    tq('tp6-1','tec-p6',1,'CF/88','Art. 5º, LXXIV e LXXVI',
      'São gratuitos para os reconhecidamente pobres, na forma da lei, o registro civil de nascimento e a certidão de óbito; já as ações de habeas corpus e habeas data são gratuitas para todos, independentemente da condição econômica.',
      true,'Contraste técnico fiel (Art. 5º, LXXVI × LXXVII)','','registro de nascimento e óbito (pobres) × HC e HD (gratuitos para todos)',
      'CF/88, Art. 5º, LXXVI (nascimento e óbito: reconhecidamente pobres) e LXXVII (HC e HD: gratuitos para todos).',
      'Pegadinha recorrente: certidão de CASAMENTO não está no inciso LXXVI (só nascimento e óbito), e HC/HD são gratuitos para TODOS!',CF),

    tq('tp6-2','tec-p6',1,'CF/88','Art. 5º, XXXIX e XL',
      'Não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal, e a lei penal mais benéfica retroagirá para beneficiar o réu, inclusive alcançando fatos já decididos com trânsito em julgado.',
      true,'Literalidade fiel (Art. 5º, XXXIX e XL CF)','','lei anterior [...] retroage para beneficiar o réu',
      'CF/88, Art. 5º, XXXIX (anterioridade/legalidade penal) e XL (a lei penal não retroagirá, salvo para beneficiar o réu).',
      'A retroatividade benéfica (novatio legis in mellius) alcança até sentenças condenatórias transitadas em julgado!',CF),

    tq('tp6-3','tec-p6',1,'CF/88','Art. 12, II, "a" e "b"',
      'Aos originários de países de língua portuguesa exigem-se, para a naturalização ordinária, apenas residência por um ano ininterrupto e idoneidade moral; aos estrangeiros de qualquer nacionalidade, exigem-se residência há mais de quinze anos ininterruptos e ausência de condenação penal, desde que requeiram a nacionalidade brasileira.',
      true,'Assertiva composta fiel (Art. 12, II CF)','','1 ano + idoneidade moral (língua portuguesa) × mais de 15 anos + sem condenação penal (qualquer nacionalidade)',
      'CF/88, Art. 12, II, "a" (1 ano ininterrupto + idoneidade moral para países de língua portuguesa) e "b" (mais de 15 anos ininterruptos + sem condenação penal + requerimento).',
      'Atenção: ambos dependem de manifestação/requerimento (não existe naturalização automática imposta pelo Brasil)!',CF),

    tq('tp6-4','tec-p6',1,'CF/88','Art. 14, §§ 8º e 9º (Militar elegível)',
      'O militar alistável é elegível: se contar menos de dez anos de serviço, deverá afastar-se da atividade; se contar mais de dez anos de serviço, será agregado pela autoridade superior e, se eleito, passará automaticamente, no ato da diplomação, para a inatividade.',
      true,'Literalidade fiel (Art. 14, § 8º CF)','','menos de 10 anos: afasta-se; mais de 10 anos: agregado e vai para inatividade na diplomação',
      'CF/88, Art. 14, § 8º: disciplina as duas faixas do militar alistável (menos de 10 anos = afastamento definitivo; mais de 10 anos = agregação + inatividade automática na diplomação).',
      'Pegadinha clássica: a passagem para a inatividade ocorre no ato da DIPLOMAÇÃO (não da posse!).',CF),

    tq('tp6-5','tec-p6',1,'CF/88','Art. 17, § 1º e § 3º (Partidos Políticos)',
      'É assegurada aos partidos políticos autonomia para definir sua estrutura interna e adotar critérios de escolha e regime de suas coligações nas eleições majoritárias, sendo vedada a celebração de coligações nas eleições proporcionais, sem obrigatoriedade de vinculação entre as candidaturas em âmbito nacional, estadual, distrital ou municipal.',
      true,'Literalidade fiel (Art. 17, § 1º — EC 97/2017)','','vedada coligação nas eleições proporcionais [...] sem verticalização',
      'CF/88, Art. 17, § 1º (EC 97/2017): admite coligações nas eleições MAJORITÁRIAS e VEDA coligações nas eleições PROPORCIONAIS (Deputados e Vereadores).',
      'Atenção à diferença: COLIGAÇÕES são vedadas nas proporcionais; FEDERAÇÕES partidárias (Lei 14.208/21, duração mínima de 4 anos) são permitidas!',CF),

    tq('tp6-6','tec-p6',1,'CF/88','Art. 15, I a V',
      'A incapacidade civil absoluta, a recusa de cumprir obrigação a todos imposta ou prestação alternativa e a improbidade administrativa são hipóteses constitucionais de cassação de direitos políticos.',
      false,'Instituto constitucional vedado (Art. 15)',
      'hipóteses constitucionais de cassação de direitos políticos',
      'É VEDADA a cassação de direitos políticos (são hipóteses de perda ou suspensão!)',
      'CF/88, Art. 15: é vedada a cassação de direitos políticos, cuja perda ou suspensão só se dará nos cinco casos taxativos listados.',
      'Sempre que uma assertiva falar em "cassação de direitos políticos" na CF/88, marque ERRADO sem hesitar!',CF)
  ];

  global.LeiSeca = global.LeiSeca || {};
  global.LeiSeca.TEC_PRIORITY_METAS = TEC_PRIORITY_METAS;
  global.LeiSeca.TEC_PRIORITY_QUESTIONS = TEC_PRIORITY_QUESTIONS;
})(window);
