/* ==========================================================================
   Lei Seca TRT 23 — Grande Expansão Nível Superior FCC (Blocos 1, 2, 3, 4 e 10)
   +100 Questões Analíticas de Lei Seca, Súmulas e OJs (Fontes Oficiais)
   ========================================================================== */

(function (global) {
  'use strict';

  const U = (global.LeiSeca && global.LeiSeca.OFFICIAL_URLS) || {};

  function eq(id, metaId, block, law, ref, stmt, ans, trap, wrong, right, literal, tip, url, srcType) {
    return {
      id, metaId, block, law,
      discipline: `Bloco ${block}`,
      level: 'Nível Superior FCC',
      sourceType: srcType || (block === 10 ? 'Jurisprudência Oficial' : 'Lei Seca'),
      sourceUrl: url || U.cf,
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

  const BANK_EXPANSION_FCC = [
    /* ===================== BLOCO 1 — CONSTITUCIONAL (+18) ===================== */
    eq('exp-b1-1','dia-001',1,'CF/88','Art. 5º, XIII e XIV',
      'É livre o exercício de qualquer trabalho, ofício ou profissão, atendidas as qualificações profissionais que a lei estabelecer, sendo assegurado a todos o acesso à informação e resguardado o sigilo da fonte, quando necessário ao exercício profissional.',
      true,'Literalidade fiel (Art. 5º, XIII e XIV)','','atendidas as qualificações profissionais que a lei estabelecer [...] sigilo da fonte',
      'CF/88, Art. 5º, XIII (norma de eficácia contida: lei pode restringir profissões) e XIV (acesso à informação + sigilo da fonte quando necessário ao exercício profissional).',
      'Cuidado: Art. 5º, IV VEDA o anonimato na manifestação do pensamento; já o XIV RESGUARDA o sigilo da fonte quando necessário ao exercício profissional!',U.cf),

    eq('exp-b1-2','dia-001',1,'CF/88','Art. 5º, XXII, XXIII e XXVI',
      'A pequena propriedade rural, assim definida em lei, desde que trabalhada pela família, não será objeto de penhora para pagamento de débitos decorrentes de sua atividade produtiva.',
      true,'Literalidade fiel (Art. 5º, XXVI)','','pequena propriedade rural [...] trabalhada pela família [...] débitos de sua atividade produtiva',
      'CF/88, Art. 5º, XXVI: impenhorabilidade da pequena propriedade rural trabalhada pela família por débitos decorrentes de sua atividade produtiva.',
      'Requisito cumulativo: pequena propriedade rural + trabalhada pela família + débito da atividade produtiva!',U.cf),

    eq('exp-b1-3','dia-002',1,'CF/88','Art. 5º, LXI e LXII',
      'Ninguém será preso senão em flagrante delito ou por ordem escrita e fundamentada de autoridade judiciária competente, salvo nos casos de transgressão militar ou crime propriamente militar, definidos em lei.',
      true,'Literalidade fiel com exceção (Art. 5º, LXI)','','salvo transgressão militar ou crime propriamente militar',
      'CF/88, Art. 5º, LXI: prisão exige flagrante ou ordem judicial escrita e fundamentada, ressalvada transgressão militar ou crime propriamente militar.',
      'Lembre-se do inciso LXII: a prisão de qualquer pessoa e o local onde se encontre serão comunicados IMEDIATAMENTE ao juiz competente e à família do preso ou à pessoa por ele indicada!',U.cf),

    eq('exp-b1-4','dia-002',1,'CF/88','Art. 5º, LXVII + SV 25',
      'No texto literal da Constituição Federal, admite-se a prisão civil por dívida apenas nas hipóteses de inadimplemento voluntário e inescusável de obrigação alimentícia e de depositário infiel, embora a Súmula Vinculante 25 do STF tenha tornado ilícita a prisão do depositário infiel.',
      true,'Confronto texto CF × SV 25 STF','','texto CF prevê alimentícia e depositário infiel; SV 25 proibiu depositário infiel',
      'CF/88, Art. 5º, LXVII (texto formal prevê as duas exceções) c/c Súmula Vinculante 25 STF (é ilícita a prisão civil de depositário infiel, qualquer que seja a modalidade do depósito).',
      'Dica de ouro na FCC: se a questão perguntar "segundo o texto literal da CF", o depositário infiel ainda está escrito lá; se perguntar segundo o STF/SV 25, só existe prisão civil por ALIMENTOS!',U.cf),

    eq('exp-b1-5','dia-002',1,'CF/88','Art. 5º, LXXI (Mandado de Injunção)',
      'Conceder-se-á mandado de injunção sempre que a falta de norma regulamentadora torne inviável o exercício dos direitos e liberdades constitucionais e das prerrogativas inerentes à nacionalidade, à soberania e à cidadania.',
      true,'Literalidade fiel (Art. 5º, LXXI)','','falta de norma regulamentadora [...] nacionalidade, soberania e cidadania',
      'CF/88, Art. 5º, LXXI: remédio contra omissão legislativa que inviabiliza direitos constitucionais ou prerrogativas da nacionalidade, soberania e cidadania.',
      'Não confunda com Ação Popular (cidadão) nem com ADO (controle concentrado no STF)!',U.cf),

    eq('exp-b1-6','dia-003',1,'CF/88','Art. 14, §§ 5º e 6º',
      'O Presidente da República, os Governadores de Estado e do Distrito Federal e os Prefeitos podem ser reeleitos para um único período subsequente, devendo renunciar aos respectivos mandatos até seis meses antes do pleito apenas se quiserem concorrer a outros cargos.',
      true,'Literalidade fiel (Art. 14, §§ 5º e 6º)','','um único período subsequente [...] renunciar até 6 meses apenas para outros cargos',
      'CF/88, Art. 14, § 5º (reeleição para 1 único período subsequente) e § 6º (renúncia até 6 meses antes somente para concorrer a outros cargos).',
      'Para concorrer à REELEIÇÃO ao mesmo cargo, o Chefe do Executivo NÃO precisa renunciar!',U.cf),

    eq('exp-b1-7','dia-004',1,'CF/88','Art. 20, I a XI (Bens da União)',
      'São bens da União, entre outros, os lagos e rios que banhem mais de um Estado ou sirvam de limites com outros países, o mar territorial, os terrenos de marinha e seus acrescidos e os recursos minerais, inclusive os do subsolo.',
      true,'Literalidade fiel (Art. 20 CF)','','rios que banhem mais de um Estado [...] terrenos de marinha [...] recursos minerais inclusive do subsolo',
      'CF/88, Art. 20: elenca os bens da União (águas interestaduais/fronteiriças, mar territorial, terrenos de marinha, potenciais de energia hidráulica, recursos minerais e terras tradicionalmente ocupadas pelos índios).',
      'Atenção: águas superficiais ou subterrâneas situadas integralmente dentro de um único Estado pertencem aos ESTADOS (Art. 26, I)!',U.cf),

    eq('exp-b1-8','dia-004',1,'CF/88','Art. 34 e Art. 36, I a III',
      'A intervenção federal para prover a execução de lei federal, ordem ou decisão judicial depende de provimento pelo STF de representação do Procurador-Geral da República em qualquer dessas hipóteses.',
      false,'Requisito misturado (Art. 36, II × III)',
      'em qualquer dessas hipóteses',
      'desobediência a ordem/decisão judicial depende de REQUISIÇÃO do STF, STJ ou TSE (inciso II); representação do PGR no STF é para execução de LEI FEDERAL ou princípios sensíveis (inciso III)!',
      'CF/88, Art. 36, II (requisição do STF, STJ ou TSE para desobediência a ordem/decisão judicial) e III (provimento pelo STF de representação do PGR para princípios sensíveis e recusa à execução de lei federal).',
      'Pegadinha clássica FCC nível AJAJ! Ordem judicial = REQUISIÇÃO (STF/STJ/TSE). Lei federal / Princípios sensíveis = REPRESENTAÇÃO do PGR no STF!',U.cf),

    eq('exp-b1-9','dia-005',1,'CF/88','Art. 37, X e XIII',
      'É vedada a vinculação ou equiparação de quaisquer espécies remuneratórias para o efeito de remuneração de pessoal do serviço público, e a remuneração dos servidores somente poderá ser fixada ou alterada por lei específica.',
      true,'Literalidade fiel (Art. 37, X e XIII)','','vedada a vinculação ou equiparação [...] fixada ou alterada por lei específica',
      'CF/88, Art. 37, X (fixação/alteração por lei específica, observada iniciativa privativa) e XIII (vedada vinculação ou equiparação de espécies remuneratórias).',
      'Por isso a Súmula Vinculante 37 diz que o Judiciário NÃO pode aumentar vencimentos de servidores públicos sob fundamento de isonomia!',U.cf),

    eq('exp-b1-10','dia-005',1,'CF/88','Art. 37, § 10 (Vedação de acumulação de proventos)',
      'É vedada a percepção simultânea de proventos de aposentadoria do RPPS com a remuneração de cargo, emprego ou função pública, ressalvados os cargos acumuláveis na forma da Constituição, os cargos eletivos e os cargos em comissão declarados em lei de livre nomeação e exoneração.',
      true,'Literalidade fiel com 3 exceções (Art. 37, § 10)','','cargos acumuláveis, cargos eletivos e cargos em comissão',
      'CF/88, Art. 37, § 10: veda acumular proventos do RPPS com remuneração ativa, SALVO: (1) cargos acumuláveis na CF, (2) cargos eletivos e (3) cargos em comissão.',
      'Guarde as 3 exceções do § 10 (A-E-C): Acumuláveis, Eletivos e Comissão!',U.cf),

    eq('exp-b1-11','dia-006',1,'CF/88','Art. 60, § 5º e Art. 67',
      'Enquanto a matéria constante de proposta de emenda constitucional rejeitada ou havida por prejudicada não pode ser objeto de nova proposta na mesma sessão legislativa sem exceções, a matéria constante de projeto de lei rejeitado somente poderá constituir objeto de novo projeto na mesma sessão legislativa mediante proposta da maioria absoluta dos membros de qualquer das Casas do Congresso.',
      true,'Contraste técnico fiel (Art. 60 § 5º × Art. 67)','','EC rejeitada: irrepetível na mesma sessão legislativa (absoluta); PL rejeitado: admite mediante maioria absoluta de qualquer Casa',
      'CF/88, Art. 60, § 5º (PEC rejeitada: vedação absoluta na mesma sessão legislativa) e Art. 67 (PL rejeitado: admite reapresentação na mesma sessão por maioria absoluta de qualquer Casa).',
      'Contraste clássico da FCC! Para PEC e Medida Provisória (Art. 62, § 10) a vedação na mesma sessão é ABSOLUTA; para Projeto de Lei cabe exceção por maioria absoluta!',U.cf),

    eq('exp-b1-12','dia-006',1,'CF/88','Art. 61, § 2º (Iniciativa Popular)',
      'A iniciativa popular federal pode ser exercida pela apresentação à Câmara dos Deputados de projeto de lei subscrito por, no mínimo, um por cento do eleitorado nacional, distribuído pelo menos por cinco Estados, com não menos de três décimos por cento dos eleitores de cada um deles.',
      true,'Literalidade fiel (Art. 61, § 2º)','','1% do eleitorado nacional, pelo menos 5 Estados, mínimo de 0,3% em cada',
      'CF/88, Art. 61, § 2º: exige 1% eleitorado nacional + mínimo 5 Estados + >= 0,3% em cada Estado, apresentado à Câmara dos Deputados.',
      'Números da iniciativa popular federal: 1% – 5 – 0,3%! (Para Município é 5% do eleitorado — Art. 29, XIII).',U.cf),

    eq('exp-b1-13','dia-007',1,'CF/88','Art. 93, VIII (Remoção/Disponibilidade de Juiz)',
      'O ato de remoção ou de disponibilidade do magistrado, por interesse público, fundar-se-á em decisão por voto da maioria absoluta do respectivo tribunal ou do Conselho Nacional de Justiça, assegurada ampla defesa.',
      true,'Literalidade fiel (Art. 93, VIII — EC 103/2019)','','maioria absoluta do respectivo tribunal ou do CNJ',
      'CF/88, Art. 93, VIII (redação da EC 103/2019): remoção ou disponibilidade por interesse público exige MAIORIA ABSOLUTA (não mais 2/3, e a EC 103 tirou "aposentadoria" compulsória sancionatória deste inciso!).',
      'Fique atento à atualização da EC 103/2019 no Art. 93, VIII: quórum é MAIORIA ABSOLUTA (e não 2/3!).',U.cf),

    eq('exp-b1-14','dia-007',1,'CF/88','Art. 95, parágrafo único, V (Quarentena)',
      'Aos juízes é vedado exercer a advocacia no juízo ou tribunal do qual se afastou, antes de decorridos três anos do afastamento do cargo por aposentadoria ou exoneração.',
      true,'Literalidade fiel (Art. 95, parágrafo único, V)','','antes de decorridos três anos do afastamento',
      'CF/88, Art. 95, parágrafo único, V: quarentena de 3 anos para magistrado aposentado ou exonerado advogar no juízo/tribunal de onde saiu (também aplicável ao MP — Art. 128, § 6º).',
      'Quarentena constitucional da magistratura e do MP = 3 ANOS (apenas no juízo ou tribunal do qual se afastou)!',U.cf),

    eq('exp-b1-15','dia-008',1,'CF/88','Art. 128, § 5º, I (Garantias do MP)',
      'Os membros do Ministério Público gozam das garantias de vitaliciedade após dois anos de exercício, inamovibilidade (salvo motivo de interesse público mediante decisão colegiada por maioria absoluta) e irredutibilidade de subsídio.',
      true,'Literalidade fiel (Art. 128, § 5º, I)','','vitaliciedade após dois anos [...] inamovibilidade [...] irredutibilidade',
      'CF/88, Art. 128, § 5º, I: mesmas garantias dos juízes (vitaliciedade em 2 anos, inamovibilidade e irredutibilidade de subsídio).',
      'Lembre-se: a Defensoria Pública tem inamovibilidade, mas NÃO tem vitaliciedade (tem estabilidade em 3 anos)!',U.cf),

    eq('exp-b1-16','dia-009',1,'Lei 9.868/99','Art. 12-F e Art. 12-H (ADO)',
      'Na ação direta de inconstitucionalidade por omissão (ADO), declarada a inconstitucionalidade por omissão de medida para tornar efetiva norma constitucional, será dada ciência ao Poder competente para a adoção das providências necessárias e, em se tratando de órgão administrativo, para fazê-lo em trinta dias, salvo prazo razoável distinto fixado pelo STF.',
      true,'Literalidade fiel (Art. 12-H, § 1º, Lei 9.868/99)','','órgão administrativo: trinta dias (salvo prazo razoável fixado pelo STF)',
      'Lei 9.868/99, Art. 12-H: ao Poder Legislativo apenas dá ciência (sem prazo vinculante); a órgão administrativo fixa prazo de 30 dias (ou prazo razoável em circunstâncias excepcionais).',
      'Clássica de AJAJ! Poder Legislativo = ciência (sem prazo obrigatório). Órgão administrativo = 30 DIAS!',U.adi),

    eq('exp-b1-17','dia-010',1,'Lei 9.882/99','Art. 10, § 3º e Art. 12',
      'A decisão proferida pelo STF na arguição de descumprimento de preceito fundamental tem eficácia contra todos e efeito vinculante relativamente aos demais órgãos do Poder Público, sendo irrecorrível e insuscetível de ação rescisória.',
      true,'Literalidade fiel (Arts. 10 § 3º e 12, Lei 9.882/99)','','eficácia contra todos, efeito vinculante, irrecorrível e sem ação rescisória',
      'Lei 9.882/99, Art. 10, § 3º (erga omnes + efeito vinculante) e Art. 12 (irrecorrível, não podendo ser objeto de ação rescisória).',
      'Contra o descumprimento da decisão em ADPF (ou ADI/ADC/SV) cabe RECLAMAÇÃO diretamente ao STF (Art. 13)!',U.adpf),

    eq('exp-b1-18','dia-007',1,'CF/88','Art. 115, §§ 1º e 2º (TRT Itinerante e Câmaras)',
      'Os Tribunais Regionais do Trabalho instalarão a justiça itinerante, com a realização de audiências e demais funções de atividade jurisdicional, nos limites territoriais da respectiva jurisdição, podendo funcionar descentralizadamente mediante Câmaras regionais.',
      true,'Literalidade fiel (Art. 115, §§ 1º e 2º — EC 45/04)','','instalarão a justiça itinerante [...] poderão funcionar descentralizadamente',
      'CF/88, Art. 115, § 1º (justiça itinerante obrigatória: "instalarão") e § 2º (Câmaras regionais facultativas: "poderão funcionar descentralizadamente").',
      'Repare nos verbos constitucionais (EC 45/2004): Justiça itinerante = "INSTALARÃO" (obrigatório); Câmaras regionais = "PODERÃO" (facultativo)!',U.cf),

    /* ===================== BLOCO 2 — DIREITO DO TRABALHO (+24) ===================== */
    eq('exp-b2-1','dia-012',2,'CLT','Art. 448 e Art. 448-A',
      'Caracterizada a sucessão empresarial ou de empregadores, as obrigações trabalhistas, inclusive as contraídas à época em que os empregados trabalhavam para a empresa sucedida, são de responsabilidade do sucessor, respondendo a sucedida solidariamente apenas quando ficar comprovada fraude na transferência.',
      true,'Literalidade fiel (Art. 448-A CLT)','','responsabilidade do sucessor; sucedida só responde solidariamente em caso de fraude',
      'CLT, Art. 448-A: regra geral = responsabilidade exclusiva do sucessor; parágrafo único = responsabilidade solidária da sucedida somente se comprovada fraude na transferência.',
      'Mesma lógica do sócio retirante (Art. 10-A): fraude comprovada puxa responsabilidade SOLIDÁRIA!',U.clt),

    eq('exp-b2-2','dia-013',2,'CLT','Art. 58-A (Tempo Parcial)',
      'Considera-se trabalho em regime de tempo parcial aquele cuja duração não exceda a trinta horas semanais, sem a possibilidade de horas suplementares semanais, ou aquele cuja duração não exceda a vinte e seis horas semanais, com a possibilidade de acréscimo de até seis horas suplementares semanais.',
      true,'Literalidade fiel (Art. 58-A CLT)','','30h (sem extras) ou 26h (com até 6h extras)',
      'CLT, Art. 58-A (Reforma Trabalhista): duas modalidades de tempo parcial — até 30h semanais (sem extras) OU até 26h semanais (+ até 6h extras).',
      'Atenção: empregados em tempo parcial têm férias na MESMA tabela do Art. 130 (até 30 dias!) e PODEM converter 1/3 em abono pecuniário!',U.clt),

    eq('exp-b2-3','dia-013',2,'CLT','Art. 59-A (Jornada 12x36)',
      'Em exceção ao disposto no art. 59 da CLT, é facultado às partes, mediante acordo individual escrito, convenção coletiva ou acordo coletivo de trabalho, estabelecer horário de trabalho de doze horas seguidas por trinta e seis horas ininterruptas de descanso, observados ou indenizados os intervalos para repouso e alimentação.',
      true,'Literalidade fiel (Art. 59-A CLT + ADI 5994 STF)','','acordo individual escrito, CCT ou ACT [...] 12x36 [...] observados ou indenizados os intervalos',
      'CLT, Art. 59-A (confirmado constitucional pelo STF na ADI 5994): admite 12x36 por acordo individual escrito, ACT ou CCT, e a remuneração já abrange DSR e feriados (parágrafo único).',
      'O STF na ADI 5994 validou o acordo individual escrito para 12x36 — e na 12x36 o feriado trabalhado já está compensado no salário mensal!',U.clt),

    eq('exp-b2-4','dia-013',2,'CLT','Art. 62, I a III (Excluídos do controle de jornada)',
      'Não são abrangidos pelo regime de duração do trabalho da CLT os empregados que exercem atividade externa incompatível com a fixação de horário, os gerentes com encargos de gestão (cuja gratificação de função, se houver, não seja inferior a 40% do salário efetivo) e os empregados em teletrabalho que prestam serviço por produção ou tarefa.',
      true,'Literalidade fiel (Art. 62 CLT — Lei 14.442/22)','','atividade externa incompatível [...] gerentes (>= 40%) [...] teletrabalho por produção ou tarefa',
      'CLT, Art. 62, III (atualizado pela Lei 14.442/2022!): apenas o teletrabalho por PRODUÇÃO OU TAREFA fica fora do controle de jornada — teletrabalho por JORNADA tem direito a horas extras!',
      'Pegadinha de atualização 2022! Antes todo teletrabalhador estava excluído; hoje só o teletrabalhador por PRODUÇÃO OU TAREFA!',U.clt),

    eq('exp-b2-5','dia-013',2,'CLT','Art. 66 e Art. 73 (Interjornada e Noturno)',
      'Entre duas jornadas de trabalho haverá um período mínimo de onze horas consecutivas para descanso; e no trabalho noturno urbano (22h às 5h), a hora será computada como de cinquenta e dois minutos e trinta segundos, com acréscimo de, pelo menos, vinte por cento sobre a hora diurna.',
      true,'Assertiva composta fiel (Arts. 66 e 73 CLT)','','11 horas consecutivas [...] 22h às 5h [...] 52m30s [...] mínimo 20%',
      'CLT, Art. 66 (intervalo interjornada de 11h) e Art. 73 (noturno urbano: 22h–5h, adicional >= 20%, hora ficta de 52m30s).',
      'Compare com o noturno RURAL (Lei 5.889/73): adicional = 25%, SEM hora reduzida, lavoura 21h–5h / pecuária 20h–4h!',U.clt),

    eq('exp-b2-6','dia-014',2,'CLT','Art. 133, I a IV (Perda do direito às férias)',
      'Perde o direito a férias o empregado que, no curso do período aquisitivo, tiver percebido da Previdência Social prestações de acidente de trabalho ou de auxílio-doença por mais de seis meses, embora descontínuos.',
      true,'Literalidade fiel (Art. 133, IV CLT)','','mais de seis meses, embora descontínuos',
      'CLT, Art. 133, IV: perde férias quem recebe benefício previdenciário por doença/acidente por mais de 6 meses (contínuos ou descontínuos) no mesmo período aquisitivo, iniciando-se novo período no retorno (§ 2º).',
      'Atenção: licença-maternidade NUNCA faz perder férias (Art. 131, II)!',U.clt),

    eq('exp-b2-7','dia-014',2,'CLT','Art. 139 (Férias Coletivas)',
      'As férias coletivas poderão ser gozadas em dois períodos anuais, desde que nenhum deles seja inferior a dez dias corridos, devendo o empregador comunicar ao órgão local do Ministério do Trabalho com antecedência mínima de quinze dias.',
      true,'Literalidade fiel (Art. 139, §§ 1º e 2º CLT)','','dois períodos anuais [...] nenhum inferior a 10 dias corridos [...] comunicar com 15 dias',
      'CLT, Art. 139: férias coletivas em até 2 períodos anuais (>= 10 dias corridos cada) + comunicação ao MTE e sindicatos com 15 dias de antecedência.',
      'Não confunda! Férias INDIVIDUAIS = até 3 períodos (14/5 dias). Férias COLETIVAS = até 2 períodos (mínimo 10 dias corridos cada)!',U.clt),

    eq('exp-b2-8','dia-015',2,'CLT','Art. 193, § 2º e Art. 194',
      'O empregado que trabalhar simultaneamente em condições insalubres e perigosas poderá optar pelo adicional de insalubridade que porventura lhe seja devido, sendo vedada a cumulação dos dois adicionais, e o direito cessa com a eliminação do risco à sua saúde ou integridade física.',
      true,'Literalidade fiel (Arts. 193 § 2º e 194 CLT)','','poderá optar [...] vedada a cumulação [...] cessa com a eliminação do risco',
      'CLT, Art. 193, § 2º (opção entre insalubridade e periculosidade — vedada cumulação, confirmada pelo TST no IRR Tema 17) e Art. 194 (cessa com eliminação do risco).',
      'O TST em recurso repetitivo (Tema 17) confirmou: NÃO se acumulam insalubridade e periculosidade, ainda que os fatos geradores sejam distintos!',U.clt),

    eq('exp-b2-9','dia-016',2,'CLT','Art. 391-A e Art. 392-A',
      'A confirmação do estado de gravidez advindo no curso do contrato de trabalho, ainda que durante o prazo do aviso prévio trabalhado ou indenizado, garante à empregada gestante a estabilidade provisória prevista no ADCT; e à empregada que adotar ou obtiver guarda judicial para fins de adoção de criança ou adolescente será concedida licença-maternidade de 120 dias.',
      true,'Assertiva composta fiel (Arts. 391-A e 392-A CLT)','','ainda que durante o aviso prévio trabalhado ou indenizado [...] adoção: 120 dias',
      'CLT, Art. 391-A (estabilidade gestante mesmo se gravidez confirmada no aviso prévio trabalhado ou indenizado) e Art. 392-A (licença-maternidade de 120 dias para adoção/guarda, independentemente da idade da criança ou adolescente!).',
      'O mesmo direito do Art. 391-A aplica-se ao empregado adotante ao qual tenha sido concedida guarda provisória para fins de adoção (parágrafo único)!',U.clt),

    eq('exp-b2-10','dia-017',2,'CLT','Art. 458, § 2º (Salário-utilidade)',
      'Não serão consideradas como salário as utilidades concedidas pelo empregador como vestuários e equipamentos utilizados no local de trabalho para a prestação do serviço, educação, transporte destinado ao deslocamento para o trabalho, assistência médica e previdência privada.',
      true,'Literalidade fiel (Art. 458, § 2º CLT)','','não são salário: EPI/uniforme, educação, transporte, assistência médica, seguro de vida, previdência privada',
      'CLT, Art. 458, § 2º: lista utilidades fornecidas PARA o trabalho (ou expressamente excluídas) que NÃO integram o salário.',
      'Atenção à distinção clássica: fornecido PARA o trabalho = não é salário; fornecido PELO trabalho (ex.: carro/moradia para uso pessoal) = é salário in natura! (Bebidas alcoólicas e drogas nocivas NUNCA podem compor salário — caput).',U.clt),

    eq('exp-b2-11','dia-018',2,'CLT','Art. 473 (Faltas justificadas — Interrupção)',
      'O empregado poderá deixar de comparecer ao serviço sem prejuízo do salário até dois dias consecutivos em caso de falecimento de cônjuge, ascendente ou descendente, até três dias consecutivos em virtude de casamento e até dois dias para acompanhar consultas médicas da esposa ou companheira durante a gravidez.',
      false,'Atualização recente da Lei 14.457/2022 (Art. 473, X)',
      'até dois dias para acompanhar consultas médicas da esposa ou companheira',
      'até 6 (seis) vezes para acompanhar consultas médicas e exames complementares durante o período de gravidez de sua esposa ou companheira!',
      'CLT, Art. 473, X (redação dada pela Lei nº 14.457/2022): dispensas do horário de trabalho pelo tempo necessário para acompanhar sua esposa ou companheira em até 6 consultas médicas ou exames complementares durante a gravidez.',
      'Atualização quentíssima da Lei 14.457/2022! Subiu de "até 2 dias" para ATÉ 6 CONSULTAS/EXAMES!',U.clt),

    eq('exp-b2-12','dia-019',2,'CLT','Art. 482 e Art. 483',
      'Na rescisão indireta (falta grave do empregador prevista no art. 483 da CLT), o empregado poderá pleitear a rescisão do contrato e o pagamento das respectivas indenizações, permanecendo ou não no serviço até final decisão do processo nas hipóteses de descumprimento das obrigações contratuais ou redução do trabalho por peça/tarefa.',
      true,'Literalidade fiel (Art. 483, § 3º CLT)','','permanecendo ou não no serviço até final decisão (alíneas "d" e "g")',
      'CLT, Art. 483, § 3º: nas hipóteses das letras "d" (não cumprir obrigações do contrato) e "g" (reduzir trabalho por peça/tarefa), o empregado pode escolher permanecer ou não no serviço até a decisão final.',
      'A rescisão indireta garante TODAS as verbas da dispensa sem justa causa (aviso prévio, saque + 40% FGTS, seguro-desemprego)!',U.clt),

    eq('exp-b2-13','dia-020',2,'CLT','Art. 510-A e Art. 510-D',
      'Nas empresas com mais de duzentos empregados, é assegurada a eleição de comissão de representantes dos empregados com mandato de um ano, vedada a dispensa arbitrária desde o registro da candidatura até um ano após o fim do mandato.',
      true,'Literalidade fiel (Arts. 510-A e 510-D CLT)','','mais de 200 empregados [...] mandato de 1 ano [...] garantia até 1 ano após o fim do mandato',
      'CLT, Art. 510-A (3 membros: >200 a 3.000; 5 membros: >3.000 a 5.000; 7 membros: >5.000) e Art. 510-D (mandato de 1 ano, vedada recondução nos 2 períodos subsequentes, garantia contra dispensa arbitrária até 1 ano após mandato).',
      'Número de membros da comissão do Art. 510-A: 3, 5 ou 7 (conforme porte da empresa)!',U.clt),

    eq('exp-b2-14','dia-021',2,'CLT','Art. 522 e Súmula 369, II TST',
      'A estabilidade provisória do dirigente sindical prevista no art. 522 da CLT limita-se a sete dirigentes titulares e igual número de suplentes, não se aplicando se o registro da candidatura ocorrer no curso do aviso prévio.',
      true,'Literalidade CLT + Súmula 369, II e V TST','','7 titulares + 7 suplentes [...] não se aplica no curso do aviso prévio',
      'CLT, Art. 522 c/c Súmula 369, II (limite de 7 titulares e 7 suplentes) e V (registro da candidatura no curso do aviso prévio não assegura estabilidade).',
      'Compare! Gestante no aviso prévio = TEM estabilidade (Art. 391-A). Dirigente sindical no aviso prévio = NÃO tem estabilidade (Súmula 369, V)!',U.clt),

    eq('exp-b2-15','dia-022',2,'CLT','Art. 611-A, caput e incisos',
      'A convenção coletiva e o acordo coletivo de trabalho têm prevalência sobre a lei quando dispuserem, entre outros temas, sobre banco de horas anual, intervalo intrajornada respeitado o limite mínimo de trinta minutos para jornadas superiores a seis horas e troca do dia de feriado.',
      true,'Literalidade fiel (Art. 611-A, II, III e XI CLT)','','banco de horas anual, intervalo mínimo de 30 minutos e troca do dia de feriado',
      'CLT, Art. 611-A: rol exemplificativo ("entre outros") do negociado sobre o legislado — inclui intervalo mínimo de 30 min para jornadas > 6h e troca de feriado.',
      'Atenção: o rol do Art. 611-A é EXEMPLIFICATIVO ("entre outros"); já o rol do Art. 611-B (direitos inegociáveis) é TAXATIVO ("exclusivamente")!',U.clt),

    eq('exp-b2-16','dia-023',2,'Lei 8.036/90','Art. 15, §§ 5º e 6º (FGTS em afastamentos)',
      'O depósito mensal do FGTS é obrigatório também nos casos de afastamento para prestação do serviço militar obrigatório e licença por acidente do trabalho.',
      true,'Literalidade fiel (Art. 15, § 5º, Lei 8.036/90)','','serviço militar obrigatório e licença por acidente do trabalho',
      'Lei 8.036/90, Art. 15, § 5º: mantém obrigatório o depósito de FGTS durante serviço militar obrigatório e afastamento por acidente do trabalho (além de licença-maternidade).',
      'Cuidado: no auxílio-doença COMUM (não acidentário), o empregador NÃO é obrigado a depositar FGTS!',U.fgts),

    eq('exp-b2-17','dia-024',2,'Lei 8.036/90','Art. 20 (Hipóteses de saque do FGTS)',
      'A conta vinculada do trabalhador no FGTS poderá ser movimentada, entre outras hipóteses, na despedida sem justa causa, na extinção normal do contrato a termo, na aposentadoria concedida pela Previdência Social e quando o trabalhador permanecer três anos ininterruptos fora do regime do FGTS.',
      true,'Literalidade fiel (Art. 20, I, III, VIII e IX, Lei 8.036/90)','','sem justa causa, contrato a termo, aposentadoria e 3 anos fora do regime',
      'Lei 8.036/90, Art. 20: lista as hipóteses de saque (inclui ainda neoplasia maligna, HIV, estágio terminal, calamidade pública, idade >= 70 anos e financiamento habitacional SFH).',
      'No pedido de demissão e na dispensa POR JUSTA CAUSA, o trabalhador NÃO saca o FGTS (salvo se ficar 3 anos ininterruptos fora do regime ou se enquadrar em outra hipótese do Art. 20)!',U.fgts),

    eq('exp-b2-18','dia-026',2,'Lei 6.019/74','Art. 5º-C e Art. 5º-D (Quarentena na Terceirização)',
      'O empregado que for demitido não poderá prestar serviços para esta mesma empresa na qualidade de empregado de empresa prestadora de serviços terceirizados antes do decurso de prazo de dezoito meses, contados a partir da demissão do empregado.',
      true,'Literalidade fiel (Art. 5º-D, Lei 6.019/74)','','prazo de dezoito meses contados da demissão',
      'Lei 6.019/74, Art. 5º-D: quarentena de 18 meses para evitar a chamada "pejotização/terceirização imediata" de ex-empregado demitido (idem para pessoa jurídica cujos titulares/sócios prestaram serviços nos últimos 18 meses — Art. 5º-C).',
      'Número campeão da FCC na Lei 6.019/74: quarentena = 18 MESES (ressalvado sócio aposentado)!',U.terc),

    eq('exp-b2-19','dia-027',2,'Lei 7.783/89','Art. 7º e Art. 17 (Efeitos da Greve e Lockout)',
      'A participação em greve suspende o contrato de trabalho, devendo as relações obrigacionais durante o período ser regidas pelo acordo, convenção, laudo arbitral ou decisão da Justiça do Trabalho; e fica vedada a paralisação das atividades por iniciativa do empregador (lockout).',
      true,'Literalidade fiel (Arts. 7º e 17, Lei 7.783/89)','','suspende o contrato de trabalho [...] vedado o lockout',
      'Lei 7.783/89, Art. 7º (greve = SUSPENSÃO do contrato, vedada rescisão e contratação de substitutos durante greve legítima, salvo arts. 9º e 14) e Art. 17 (lockout é VEDADO, assegurando salários aos trabalhadores).',
      'Greve = SUSPENSÃO do contrato. Lockout (greve patronal) = VEDADO (e gera INTERRUPÇÃO, com pagamento integral de salários)!',U.greve),

    eq('exp-b2-20','dia-028',2,'CLT (Lei 14.442/22)','Art. 75-F (Prioridade no Teletrabalho)',
      'Os empregadores deverão dar prioridade aos empregados com deficiência e aos empregados com filhos ou criança sob guarda judicial até quatro anos de idade na alocação em vagas para atividades que possam ser efetuadas por meio do teletrabalho ou trabalho remoto.',
      true,'Literalidade fiel (Art. 75-F CLT — Lei 14.442/22)','','empregados com deficiência e com filhos/guarda até 4 anos de idade',
      'CLT, Art. 75-F (Lei 14.442/2022): prioridade na alocação em teletrabalho para PcD e empregados com filhos/guarda judicial até 4 anos.',
      'Atenção à idade literal da Lei 14.442/22: filhos até 4 ANOS de idade (não 6 anos)!',U.igualdade),

    /* ===================== BLOCO 3 — PROCESSO DO TRABALHO (+18) ===================== */
    eq('exp-b3-1','dia-029',3,'CLT (Processo)','Art. 651, §§ 1º e 3º (Exceções de Competência Territorial)',
      'Em se tratando de empregador que promova realização de atividades fora do lugar do contrato de trabalho, é assegurado ao empregado apresentar reclamação no foro da celebração do contrato ou no da prestação dos respectivos serviços.',
      true,'Literalidade fiel (Art. 651, § 3º CLT)','','foro da celebração do contrato OU da prestação dos serviços',
      'CLT, Art. 651, § 3º: opção do empregado entre o local da celebração ou da prestação de serviços (ex.: empresas circenses, feiras, montagens itinerantes).',
      'E para o agente/viajante comercial (§ 1º): Vara da localidade onde a empresa tenha agência ou filial a que esteja subordinado; na falta, Vara do domicílio do empregado ou localidade mais próxima!',U.clt),

    eq('exp-b3-2','dia-030',3,'CLT (Processo)','Art. 789, caput (Custas Trabalhistas)',
      'Nos dissídios individuais e coletivos do trabalho, as custas relativas ao processo de conhecimento incidirão à base de 2%, observado o mínimo de R$ 10,64 e o máximo de quatro vezes o limite máximo dos benefícios do RGPS.',
      true,'Literalidade fiel (Art. 789 CLT — Reforma)','','base de 2%, mínimo R$ 10,64, teto de 4x o limite máximo do RGPS',
      'CLT, Art. 789: custas = 2% (mínimo R$ 10,64; teto = 4x teto RGPS). Em caso de acordo, se de outra forma não for convencionado, dividem-se em partes iguais (§ 3º)!',
      'São isentos de custas (Art. 790-A): beneficiários da justiça gratuita, União, Estados, DF, Municípios, autarquias/fundações públicas e o MPT (MAS NÃO empresas públicas nem sociedades de economia mista!).',U.clt),

    eq('exp-b3-3','dia-030',3,'CLT (Processo)','Art. 793-C e Art. 793-D (Litigância de Má-Fé)',
      'Na CLT, o juiz condenará o litigante de má-fé a pagar multa superior a 1% e inferior a 10% do valor corrigido da causa, aplicando-se essa mesma multa à testemunha que intencionalmente alterar a verdade dos fatos ou omitir fatos essenciais ao julgamento da causa.',
      true,'Literalidade fiel (Arts. 793-C e 793-D CLT)','','superior a 1% e inferior a 10% [...] aplicável também à testemunha',
      'CLT, Art. 793-C (multa > 1% e < 10%) e Art. 793-D (estende a multa à testemunha mentirosa!).',
      'Pegadinha clássica da Reforma Trabalhista! A CLT criou expressamente a multa por litigância de má-fé para a TESTEMUNHA (Art. 793-D)!',U.clt),

    eq('exp-b3-4','dia-030',3,'CLT (Processo)','Art. 794 e Art. 795 (Nulidades na CLT)',
      'Nos processos sujeitos à apreciação da Justiça do Trabalho só haverá nulidade quando resultar dos atos inquinados manifesto prejuízo às partes litigantes, devendo as nulidades ser arguidas à primeira vez em que as partes tiverem de falar em audiência ou nos autos, salvo a fundada em incompetência de foro.',
      true,'Literalidade fiel (Arts. 794 e 795 CLT)','','manifesto prejuízo [...] primeira oportunidade [...] salvo incompetência de foro',
      'CLT, Art. 794 (princípio da transcendência/prejuízo) e Art. 795 (princípio da convalidação/preclusão, ressalvada incompetência absoluta — "de foro" — declarável ex officio).',
      'Atenção ao Art. 796, "b": a nulidade NÃO será pronunciada quando arguida por quem lhe tiver dado causa!',U.clt),

    eq('exp-b3-5','dia-031',3,'CLT (Processo)','Art. 843, § 3º (Preposto)',
      'Na audiência trabalhista, o preposto que representa o empregador não precisa ser empregado da parte reclamada.',
      true,'Literalidade fiel (Art. 843, § 3º CLT — Reforma)','','não precisa ser empregado da parte reclamada',
      'CLT, Art. 843, § 3º: o preposto a que se refere o § 1º deste artigo não precisa ser empregado da parte reclamada (superou a antiga Súmula 377 do TST!).',
      'Pós-Reforma Trabalhista: qualquer pessoa com conhecimento dos fatos pode ser preposto — NÃO precisa mais ser empregado!',U.clt),

    eq('exp-b3-6','dia-032',3,'CLT (Processo)','Art. 844, §§ 2º e 3º (Arquivamento e Custas)',
      'Na hipótese de ausência injustificada do reclamante à audiência que implique arquivamento da reclamação, este será condenado ao pagamento das custas, ainda que beneficiário da justiça gratuita, salvo se comprovar em quinze dias motivo legalmente justificável, sendo o pagamento das custas condição para a propositura de nova demanda.',
      true,'Literalidade fiel (Art. 844, §§ 2º e 3º CLT + ADI 5766)','','ainda que beneficiário da justiça gratuita, salvo motivo justificável em 15 dias',
      'CLT, Art. 844, §§ 2º e 3º (confirmados constitucionais pelo STF na ADI 5766!): o reclamante ausente sem justificativa em 15 dias paga custas mesmo tendo justiça gratuita!',
      'ATENÇÃO À ADI 5766 DO STF! O STF declarou INCONSTITUCIONAIS trechos dos arts. 790-B e 791-A § 4º (perícia/honorários do beneficiário da JG), MAS declarou CONSTITUCIONAL o Art. 844, § 2º (custas do arquivamento)!',U.clt),

    eq('exp-b3-7','dia-032',3,'CLT (Processo)','Art. 844, § 4º (Quando a revelia NÃO produz efeitos)',
      'A revelia no Processo do Trabalho não produz o efeito de confissão ficta quanto à matéria de fato se, havendo pluralidade de reclamados, algum deles contestar a ação, se o litígio versar sobre direitos indisponíveis, se a petição inicial não estiver acompanhada de instrumento indispensável ou se as alegações forem inverossímeis ou contraditórias com a prova dos autos.',
      true,'Literalidade fiel (Art. 844, § 4º, I a IV CLT)','','pluralidade com contestação, direitos indisponíveis, instrumento indispensável ausente ou alegações inverossímeis',
      'CLT, Art. 844, § 4º: reproduz na CLT as 4 hipóteses clássicas em que a revelia NÃO gera presunção de veracidade!',
      'Memorize os 4 incisos do § 4º do Art. 844 — caem direto na FCC!',U.clt),

    eq('exp-b3-8','dia-034',3,'CLT (Processo)','Art. 855-A, § 1º (IDPJ — Recursos)',
      'No incidente de desconsideração da personalidade jurídica (IDPJ) no Processo do Trabalho, não cabe recurso de imediato da decisão interlocutória na fase cognitiva, mas da decisão na fase de execução cabe agravo de petição, independentemente de garantia do juízo.',
      true,'Literalidade fiel (Art. 855-A, § 1º, I e II CLT)','','fase cognitiva: irrecorrível de imediato; fase de execução: agravo de petição independentemente de garantia do juízo',
      'CLT, Art. 855-A, § 1º: I - cognição (não cabe recurso de imediato); II - execução (cabe agravo de petição independentemente de garantia do juízo); III - decisão monocrática de relator no Tribunal (cabe agravo interno).',
      'Detalhe cirúrgico de AJAJ! No IDPJ na execução, o Agravo de Petição INDEPENDE de garantia do juízo!',U.clt),

    eq('exp-b3-9','dia-034',3,'CLT (Processo)','Art. 882 e Art. 883-A',
      'O executado que não pagar a importância reclamada poderá garantir a execução mediante depósito da quantia, atualização, seguro-garantia judicial ou nomeação de bens à penhora; e a decisão judicial transitada em julgado somente poderá ser levada a protesto ou inscrição no BNDT depois de transcorrido o prazo de quarenta e cinco dias a contar da citação do executado, se não houver garantia do juízo.',
      true,'Assertiva composta fiel (Arts. 882 e 883-A CLT)','','seguro-garantia judicial [...] prazo de 45 dias a contar da citação',
      'CLT, Art. 882 (admite seguro-garantia judicial) e Art. 883-A (prazo de 45 dias da citação antes de protesto/BNDT).',
      'Guarde o número do Art. 883-A: 45 DIAS após a citação (sem garantia) para protestar ou inscrever no BNDT!',U.clt),

    eq('exp-b3-10','dia-035',3,'CLT (Processo)','Art. 896-A, § 1º (Transcendência no RR)',
      'No Recurso de Revista, são indicadores de transcendência, entre outros, a transcendência econômica (elevado valor da causa), política (desrespeito à jurisprudência sumulada do TST ou STF), social (postulação por reclamante de direito social constitucional) e jurídica (questão nova em torno da interpretação da legislação trabalhista).',
      true,'Literalidade fiel (Art. 896-A, § 1º, I a IV CLT)','','econômica, política, social e jurídica',
      'CLT, Art. 896-A, § 1º: lista os 4 indicadores de transcendência (E-P-S-J). Atenção: é IRRECORRÍVEL a decisão monocrática do relator que, em agravo de instrumento em RR, considerar ausente a transcendência (§ 5º — mas atenção: o STF declarou inconstitucional o § 5º na ArgInc 1000845-52 do TST!).',
      'Mnemônico da transcendência (Art. 896-A): E-P-S-J (Econômica, Política, Social e Jurídica)!',U.clt),

    eq('exp-b3-11','dia-035',3,'CLT (Processo)','Art. 899, §§ 9º e 10 (Depósito Recursal)',
      'O valor do depósito recursal será reduzido pela metade para entidades sem fins lucrativos, empregadores domésticos, microempreendedores individuais, microempresas e empresas de pequeno porte; e são isentos do depósito recursal os beneficiários da justiça gratuita, as entidades filantrópicas e as empresas em recuperação judicial.',
      true,'Contraste técnico fiel (Art. 899, §§ 9º e 10 CLT)','','metade (sem fins lucrativos, doméstico, MEI, ME, EPP) × isentos (JG, filantrópicas, recuperação judicial)',
      'CLT, Art. 899, § 9º (redução de 50%) e § 10 (isenção total — observe que a massa falida também é isenta pela Súmula 86 TST!).',
      'Campeã absoluta da FCC! Não misture os dois grupos: Entidade sem fins lucrativos = METADE (§ 9º); Entidade FILANTRÓPICA e Recuperação Judicial = ISENTAS (§ 10)!',U.clt),

    eq('exp-b3-12','dia-035',3,'CLT (Processo)','Art. 897, § 1º (Agravo de Petição)',
      'O agravo de petição só será recebido quando o agravante delimitar, justificadamente, as matérias e os valores impugnados, permitida a execução imediata da parte remanescente até o final, nos próprios autos ou por carta de sentença.',
      true,'Literalidade fiel (Art. 897, § 1º CLT)','','delimitar justificadamente matérias e valores [...] execução imediata da parte remanescente',
      'CLT, Art. 897, § 1º: pressuposto específico do Agravo de Petição = delimitação justificada de matérias E valores impugnados (a parte incontroversa continua sendo executada imediatamente!).',
      'Se delimitar só a matéria e esquecer os VALORES, o Agravo de Petição NÃO é conhecido!',U.clt),

    /* ===================== BLOCO 4 — DIREITO ADMINISTRATIVO (+20) ===================== */
    eq('exp-b4-1','dia-040',4,'LINDB','Art. 21 e Art. 24',
      'A decisão que, nas esferas administrativa, controladora ou judicial, decretar a invalidação de ato ou contrato deverá indicar de modo expresso suas consequências jurídicas e administrativas; e a revisão quanto à validade de ato ou contrato cuja produção já se houver completado levará em conta as orientações gerais da época.',
      true,'Assertiva composta fiel (Arts. 21 e 24 LINDB)','','consequências jurídicas e administrativas [...] orientações gerais da época',
      'LINDB, Art. 21 (consequências da invalidação) e Art. 24 (vedado invalidar situações plenamente constituídas com base em mudança posterior de orientação geral).',
      'Art. 24 da LINDB protege a segurança jurídica contra mudanças retroativas de entendimento!',U.lindb),

    eq('exp-b4-2','dia-041',4,'Lei 13.869/19','Art. 4º, parágrafo único (Efeitos da Condenação)',
      'A perda do cargo, do mandato ou da função pública por crime de abuso de autoridade é efeito automático da sentença condenatória, independentemente de reincidência.',
      false,'Requisitos invertidos (Art. 4º, parágrafo único)',
      'é efeito automático [...] independentemente de reincidência',
      'NÃO são automáticos (devem ser declarados motivadamente na sentença) e são condicionados à ocorrência de REINCIDÊNCIA EM CRIME DE ABUSO DE AUTORIDADE',
      'Lei 13.869/19, Art. 4º, parágrafo único: os efeitos dos incisos II (inabilitação de 1 a 5 anos) e III (perda do cargo/mandato/função) são condicionados à reincidência em crime de abuso de autoridade e NÃO são automáticos.',
      'Pegadinha nº 1 da Lei de Abuso de Autoridade! Só a obrigação de indenizar (inciso I) independe de reincidência; perda do cargo e inabilitação exigem REINCIDÊNCIA ESPECÍFICA e declaração motivada!',U.abuso),

    eq('exp-b4-3','dia-042',4,'Lei 9.784/99','Art. 18 e Art. 20 (Impedimento × Suspeição)',
      'No processo administrativo federal, a omissão do dever de comunicar impedimento constitui falta grave para efeitos disciplinares, enquanto o indeferimento de alegação de suspeição poderá ser objeto de recurso, sem efeito suspensivo.',
      true,'Assertiva composta fiel (Arts. 19 e 21, Lei 9.784/99)','','omissão de impedimento = falta grave; indeferimento de suspeição = recurso sem efeito suspensivo',
      'Lei 9.784/99, Art. 19, parágrafo único (omissão do dever de comunicar impedimento = falta grave) e Art. 21 (indeferimento de suspeição admite recurso SEM efeito suspensivo).',
      'Impedimento = critério OBJETIVO (interesse direto/indireto, atuou como perito/testemunha/cônjuge/parente até 3º grau). Suspeição = amizade íntima ou inimizade notória!',U.l9784),

    eq('exp-b4-4','dia-043',4,'Lei 9.784/99','Art. 57 e Art. 59',
      'O recurso administrativo tramitará no máximo por três instâncias administrativas, salvo disposição legal diversa, e o prazo para interposição de recurso administrativo é de dez dias, salvo disposição legal específica.',
      true,'Literalidade fiel (Arts. 57 e 59, Lei 9.784/99)','','máximo três instâncias [...] prazo de dez dias',
      'Lei 9.784/99, Art. 57 (máximo 3 instâncias), Art. 59 (10 dias para recorrer; 30 dias + 30 dias para decidir) e Art. 61 (regra geral: recurso NÃO tem efeito suspensivo!).',
      'Salvo disposição legal em contrário, o recurso administrativo na 9.784 NÃO tem efeito suspensivo (Art. 61)!',U.l9784),

    eq('exp-b4-5','dia-044',4,'Lei 8.112/90','Art. 36 e Art. 37 (Remoção × Redistribuição)',
      'Na Lei nº 8.112/90, remoção é o deslocamento do servidor, a pedido ou de ofício, no âmbito do mesmo quadro, com ou sem mudança de sede, enquanto redistribuição é o deslocamento de cargo de provimento efetivo, ocupado ou vago, para outro órgão ou entidade do mesmo Poder.',
      true,'Contraste clássico fiel (Arts. 36 e 37, Lei 8.112/90)','','remoção = servidor no mesmo quadro; redistribuição = cargo para outro órgão do mesmo Poder',
      'Lei 8.112/90, Art. 36 (remoção = deslocamento do SERVIDOR) e Art. 37 (redistribuição = deslocamento do CARGO efetivo no mesmo Poder, SEMPRE de ofício no interesse da Administração).',
      'Guarde: Remoção = move a PESSOA (mesmo quadro). Redistribuição = move o CARGO (outro órgão do mesmo Poder, sempre de ofício)!',U.l8112),

    eq('exp-b4-6','dia-047',4,'Lei 8.112/90','Art. 133 e Art. 140 (PAD Rito Sumário)',
      'Na Lei nº 8.112/90, adota-se o procedimento sumário no PAD para apuração de acumulação ilegal de cargos, abandono de cargo e inassiduidade habitual, com comissão composta por dois servidores estáveis e prazo de conclusão de trinta dias, prorrogável por até quinze dias.',
      true,'Literalidade fiel (Art. 133, §§ 1º e 7º, Lei 8.112/90)','','2 servidores estáveis [...] prazo de 30 dias prorrogável por até 15 dias',
      'Lei 8.112/90, Art. 133: PAD sumário = acumulação ilegal, abandono (>30 dias consecutivos) e inassiduidade habitual (60 dias interpolados em 12 meses) → 2 servidores estáveis, prazo 30 + 15 dias!',
      'Compare! PAD Ordinário = 3 servidores estáveis, prazo 60 + 60 dias. PAD Sumário = 2 servidores estáveis, prazo 30 + 15 dias!',U.l8112),

    eq('exp-b4-7','dia-048',4,'Lei 11.416/06','Art. 14 e Art. 15 (Adicional de Qualificação)',
      'A Lei nº 11.416/2006 institui o Adicional de Qualificação (AQ) destinado aos servidores das Carreiras dos Quadros de Pessoal do Poder Judiciário da União em razão dos conhecimentos adicionais adquiridos em ações de treinamento, títulos, diplomas ou certificados de cursos de pós-graduação.',
      true,'Literalidade fiel (Art. 14, Lei 11.416/06)','','Adicional de Qualificação (AQ) para carreiras do PJU',
      'Lei 11.416/06, Art. 14 e Art. 15: prevê AQ de 12,5% (doutorado), 10% (mestrado), 7,5% (especialização), 5% (graduação para Técnico) e 1% a 3% (ações de treinamento).',
      'Atenção: os percentuais de doutorado, mestrado e especialização NÃO são acumuláveis entre si (§ 2º), mas o de ações de treinamento PODE ser acumulado com pós-graduação!',U.l11416),

    eq('exp-b4-8','dia-049',4,'Lei 14.133/21','Art. 33 (Critérios de Julgamento)',
      'Na Lei nº 14.133/2021, o julgamento das propostas será realizado de acordo com os critérios de menor preço, maior desconto, melhor técnica ou conteúdo artístico, técnica e preço, maior lance (no caso de leilão) e maior retorno econômico.',
      true,'Literalidade fiel (Art. 33, I a VI, Lei 14.133/21)','','6 critérios: menor preço, maior desconto, melhor técnica/conteúdo artístico, técnica e preço, maior lance e maior retorno econômico',
      'Lei 14.133/21, Art. 33: elenca os 6 critérios de julgamento (observe que no PREGÃO só cabem menor preço ou maior desconto — Art. 6º, XLI!).',
      'Pegadinha FCC: na modalidade PREGÃO só se admitem os critérios de MENOR PREÇO ou MAIOR DESCONTO!',U.l14133),

    eq('exp-b4-9','dia-050',4,'Lei 14.133/21','Art. 75, VIII (Dispensa por Emergência)',
      'Na dispensa de licitação por emergência ou calamidade pública prevista na Lei nº 14.133/2021, o contrato emergencial tem prazo máximo de um ano contado da ocorrência da emergência ou calamidade, vedada a prorrogação dos respectivos contratos e a recontratação de empresa já contratada com base nessa hipótese.',
      true,'Literalidade fiel (Art. 75, VIII, Lei 14.133/21)','','prazo máximo de 1 ano, vedada prorrogação e recontratação',
      'Lei 14.133/21, Art. 75, VIII: prazo máximo subiu de 180 dias (lei antiga) para 1 ANO, mantida a vedação à prorrogação e à recontratação da mesma empresa!',
      'Atualização chave da 14.133/21: contrato emergencial = até 1 ANO (não mais 180 dias!), improrrogável!',U.l14133),

    eq('exp-b4-10','dia-053',4,'Lei 14.133/21','Art. 164 e Art. 165 (Impugnação e Recurso)',
      'Qualquer pessoa é parte legítima para impugnar edital de licitação por irregularidade na aplicação da Lei nº 14.133/2021 até três dias úteis antes da data de abertura do certame, e o prazo para interposição de recurso administrativo na licitação é de três dias úteis.',
      true,'Literalidade fiel (Arts. 164 e 165, Lei 14.133/21)','','qualquer pessoa [...] 3 dias úteis antes da abertura [...] recurso em 3 dias úteis',
      'Lei 14.133/21, Art. 164 (impugnação/esclarecimento por qualquer pessoa até 3 dias úteis antes) e Art. 165 (recurso em 3 dias úteis, com fase recursal única em regra!).',
      'A Lei 14.133 unificou em 3 DIAS ÚTEIS tanto a impugnação/esclarecimento quanto o recurso administrativo!',U.l14133),

    eq('exp-b4-11','dia-054',4,'Lei 8.429/92 (LIA)','Art. 12 e Art. 17-B (Sanções e ANPC)',
      'Na Lei de Improbidade Administrativa atualizada pela Lei nº 14.230/2021, admite-se a celebração de acordo de não persecução civil (ANPC), e a sanção de suspensão dos direitos políticos deixou de ser aplicável aos atos que atentam apenas contra os princípios da Administração Pública (art. 11).',
      true,'Literalidade rigorosa da Nova LIA (Arts. 12, III e 17-B)','','admite ANPC [...] art. 11 não gera mais suspensão de direitos políticos nem perda da função pública',
      'Lei 8.429/92, Art. 12, III (redação Lei 14.230/21): atos do Art. 11 punem-se apenas com multa civil (até 24x remuneração) e proibição de contratar/receber incentivos (até 4 anos) — NÃO têm mais perda da função nem suspensão de direitos políticos!',
      'Detalhe matador de nível superior! Prazos na Nova LIA: Art. 9º (enriquecimento) = até 14 anos; Art. 10 (lesão erário) = até 12 anos; Art. 11 (princípios) = SEM suspensão de direitos políticos e SEM perda da função!',U.lia),

    eq('exp-b4-12','dia-055',4,'Lei 12.846/13','Art. 6º e Art. 16 (Multa e Leniência)',
      'Na Lei Anticorrupção, a multa administrativa aplicada à pessoa jurídica varia de 0,1% a 20% do faturamento bruto do último exercício anterior ao da instauração do processo administrativo, e a celebração de acordo de leniência reduzirá em até dois terços o valor da multa aplicável, não eximindo a pessoa jurídica da obrigação de reparar integralmente o dano causado.',
      true,'Assertiva composta fiel (Arts. 6º e 16, Lei 12.846/13)','','0,1% a 20% [...] reduz até 2/3 da multa [...] não exime reparação integral do dano',
      'Lei 12.846/13, Art. 6º, I (multa 0,1% a 20% do faturamento bruto) e Art. 16, §§ 2º e 3º (leniência reduz multa em até 2/3, isenta publicação extraordinária e proibição de incentivos, mas NÃO afasta reparação integral do dano!).',
      'Atenção: o acordo de leniência JAMAIS dispensa o ressarcimento integral do dano causado!',U.l12846),

    eq('exp-b4-13','dia-061',4,'Lei 13.709/18 (LGPD)','Art. 5º, II e Art. 18',
      'Na LGPD, consideram-se dados pessoais sensíveis os referentes a origem racial ou étnica, convicção religiosa, opinião política, filiação a sindicato ou a organização de caráter religioso, filosófico ou político, dado referente à saúde ou à vida sexual e dado genético ou biométrico, quando vinculado a uma pessoa natural.',
      true,'Literalidade fiel (Art. 5º, II, LGPD)','','filiação a sindicato [...] saúde, vida sexual, genético ou biométrico',
      'Lei 13.709/18, Art. 5º, II: define dado pessoal sensível (atenção especial para TRT: FILIAÇÃO A SINDICATO é dado pessoal sensível!).',
      'Cuidado: CPF, RG e endereço são dados pessoais COMUNS (não são sensíveis!). Filiação a SINDICATO é DADO SENSÍVEL!',U.lgpd),

    /* ===================== BLOCO 10 — SÚMULAS, OJs E REPERCUSSÃO GERAL (+15) ===================== */
    eq('exp-b10-1','meta-j01',10,'STF (SV)','Súmula Vinculante 10',
      'Viola a cláusula de reserva de plenário (CF, art. 97) a decisão de órgão fracionário de tribunal que, embora não declare expressamente a inconstitucionalidade de lei ou ato normativo do Poder Público, afasta sua incidência, no todo ou em parte.',
      true,'Literalidade fiel (SV 10 STF)','','embora não declare expressamente [...] afasta sua incidência, no todo ou em parte',
      'Súmula Vinculante 10 STF: impede a declaração velada de inconstitucionalidade por Turma ou Câmara de tribunal.',
      'Atenção: juiz monocrático de 1º grau NÃO se submete à reserva de plenário (apenas órgãos fracionários de tribunais)!',U.stfSv,'Súmula Vinculante STF'),

    eq('exp-b10-2','meta-j02',10,'STF (SV)','Súmula Vinculante 37',
      'Não cabe ao Poder Judiciário, que não tem função legislativa, aumentar vencimentos de servidores públicos sob o fundamento de isonomia.',
      true,'Literalidade fiel (SV 37 STF)','','não cabe ao Poder Judiciário aumentar vencimentos sob fundamento de isonomia',
      'Súmula Vinculante 37 STF: proíbe aumento remuneratório judicial baseado em isonomia (exige lei específica — Art. 37, X CF).',
      'Cai constantemente em Constitucional e Administrativo da FCC!',U.stfSv,'Súmula Vinculante STF'),

    eq('exp-b10-3','meta-j03',10,'STF (SV)','Súmula Vinculante 43',
      'É inconstitucional toda modalidade de provimento que propicie ao servidor investir-se, sem prévia aprovação em concurso público destinado ao seu provimento, em cargo que não integra a carreira na qual anteriormente investido.',
      true,'Literalidade fiel (SV 43 STF)','','inconstitucional investir-se sem prévio concurso em cargo fora da carreira anterior',
      'Súmula Vinculante 43 STF: consagra a vedação à transposição/ascensão funcional sem concurso público.',
      'Por isso a ascensão e a transferência foram extintas da Lei 8.112/90!',U.stfSv,'Súmula Vinculante STF'),

    eq('exp-b10-4','meta-j04',10,'TST','Súmula 212 e OJ 191 SDI-1',
      'O ônus de provar o término do contrato de trabalho, quando negados a prestação de serviço e o despedimento, é do empregador, pois o princípio da continuidade da relação de emprego constitui presunção favorável ao empregado (Súmula 212); e o contrato de empreitada de construção civil entre o dono da obra e o empreiteiro não enseja responsabilidade solidária ou subsidiária, salvo sendo o dono da obra uma empresa construtora ou incorporadora (OJ 191 SDI-1).',
      true,'Assertiva composta fiel (Súmula 212 + OJ 191 TST)','','ônus do empregador (Súmula 212) [...] dono da obra não responde, salvo construtora/incorporadora (OJ 191)',
      'Súmula 212 TST (continuidade = presunção pró-empregado) + OJ 191 SDI-1 TST (dono da obra sem responsabilidade, salvo construtora ou incorporadora — e atenção ao IRR Tema 6 TST: inidoneidade econômico-financeira do empreiteiro pode gerar responsabilidade subsidiária se não for ente público!).',
      'Duas queridinhas da FCC na Meta J04!',U.tstSum,'Súmula / OJ TST'),

    eq('exp-b10-5','meta-j05',10,'TST','Súmula 60, II e Súmula 291',
      'Cumprida integralmente a jornada no período noturno e prorrogada esta, devido é também o adicional quanto às horas prorrogadas (Súmula 60, II); e a supressão total ou parcial pelo empregador de serviço suplementar prestado com habitualidade durante pelo menos um ano assegura ao empregado direito à indenização correspondente ao valor de um mês das horas suprimidas para cada ano ou fração igual ou superior a seis meses de prestação de serviço acima da jornada normal (Súmula 291).',
      true,'Assertiva composta fiel (Súmulas 60, II e 291 TST)','','adicional nas horas prorrogadas (60, II) [...] 1 mês por ano ou fração >= 6 meses (291)',
      'Súmula 60, II TST (prorrogação de jornada integralmente noturna mantém adicional noturno) e Súmula 291 TST (supressão de horas extras habituais >= 1 ano gera indenização, NÃO incorporação!).',
      'Atenção na Súmula 291: a supressão de horas extras habituais gera INDENIZAÇÃO (não incorporação definitiva ao salário)!',U.tstSum,'Súmula TST'),

    eq('exp-b10-6','meta-j07',10,'TST','Súmula 378, II e Súmula 390',
      'São pressupostos para a concessão da estabilidade acidentária o afastamento superior a 15 dias e a consequente percepção do auxílio-doença acidentário, salvo se constatada, após a despedida, doença profissional que guarde relação de causalidade com a execução do contrato de emprego (Súmula 378, II); e o servidor público celetista da administração direta, autárquica ou fundacional é beneficiário da estabilidade do art. 41 da CF, o que não se estende ao empregado de empresa pública ou sociedade de economia mista (Súmula 390).',
      true,'Assertiva composta fiel (Súmulas 378, II e 390 TST)','','salvo doença profissional constatada após despedida (378, II) [...] celetista da direta/autarquia/fundação tem estabilidade do art. 41; estatal não (390)',
      'Súmula 378, II TST (estabilidade acidentária e exceção da doença ocupacional pós-dispensa) e Súmula 390 TST (estabilidade do art. 41 alcança celetista da direta/autárquica/fundacional, NÃO de EP/SEM).',
      'Cuidado: empregado de estatal NÃO tem estabilidade do Art. 41 (Súmula 390, II), mas hoje sua dispensa exige MOTIVAÇÃO EM ATO FORMAL (Tema 1.022 STF)!',U.tstSum,'Súmula TST'),

    eq('exp-b10-7','meta-j10',10,'TST','Súmula 463, I e II (Justiça Gratuita PF × PJ)',
      'Para a concessão da assistência judiciária gratuita à pessoa natural, basta a declaração de hipossuficiência econômica firmada pela parte ou por seu advogado com poderes específicos; já no caso de pessoa jurídica, não basta a mera declaração, sendo necessária a demonstração cabal de impossibilidade de arcar com as despesas do processo.',
      true,'Literalidade fiel (Súmula 463 TST)','','PF: basta declaração (advogado precisa de poderes específicos); PJ: demonstração cabal',
      'Súmula 463 TST: diferencia pessoa natural (declaração de hipossuficiência, exigindo poderes específicos se assinada por advogado) de pessoa jurídica (prova cabal da insuficiência).',
      'Pegadinha clássica na Súmula 463, I: para o advogado assinar a declaração de pobreza, precisa de PODERES ESPECÍFICOS na procuração!',U.tstSum,'Súmula TST'),

    eq('exp-b10-8','meta-j11',10,'TST','Súmula 357 (Testemunha litigando)',
      'Não torna suspeita a testemunha o simples fato de estar litigando ou de ter litigado contra o mesmo empregador.',
      true,'Literalidade fiel (Súmula 357 TST)','','não torna suspeita',
      'Súmula 357 TST: o fato de a testemunha possuir ação trabalhista contra o mesmo empregador não a torna suspeita (mesmo que com pedidos idênticos — salvo comprovada troca de favores!).',
      'Uma das Súmulas mais cobradas de Processo do Trabalho em provas de TRT!',U.tstSum,'Súmula TST'),

    eq('exp-b10-9','meta-j15',10,'STF (RG)','Tema 935 STF (Contribuição Assistencial)',
      'É constitucional a instituição, por acordo ou convenção coletivos, de contribuições assistenciais a serem impostas a todos os empregados da categoria, ainda que não sindicalizados, desde que assegurado o direito de oposição.',
      true,'Repercussão Geral STF (Tema 935 — 2023)','','ainda que não sindicalizados, desde que assegurado o direito de oposição',
      'STF — Tema 935 (ARE 1.018.459, embargos julgados em 2023): validou a cobrança de contribuição assistencial em ACT/CCT para não sindicalizados, DESDE QUE assegurado o direito de oposição!',
      'Atenção à virada de jurisprudência! Antes (OJ 119 SDC) não podia cobrar de não sindicalizado; agora o STF no Tema 935 autorizou, COM DIREITO DE OPOSIÇÃO!',U.stfJur,'STF Tema 935'),

    eq('exp-b10-10','meta-j16',10,'STF (ADC 58 e 59)','Correção Monetária e Juros Trabalhistas',
      'No julgamento conjunto das ADCs 58 e 59, o STF afastou a aplicação da TR na atualização dos créditos trabalhistas e determinou a incidência do IPCA-E na fase pré-judicial (além dos juros legais do art. 39 da Lei 8.177/91) e, a partir do ajuizamento da ação, a incidência da taxa SELIC.',
      true,'Jurisprudência vinculante STF (ADCs 58/59)','','IPCA-E na fase pré-judicial e taxa SELIC a partir do ajuizamento',
      'STF — ADCs 58 e 59: até que sobrevenha solução legislativa (atenção à Lei 14.905/2024 no CC!), fase pré-judicial = IPCA-E + juros TR; fase judicial (a partir do ajuizamento) = SELIC (que já engloba juros e correção).',
      'Atenção: no julgamento dos embargos da ADC 58, o STF corrigiu o marco da SELIC de "citação" para AJUIZAMENTO da ação!',U.stfJur,'STF ADCs 58/59')
  ];

  global.LeiSeca = global.LeiSeca || {};
  global.LeiSeca.BANK_EXPANSION_FCC = BANK_EXPANSION_FCC;
})(window);
