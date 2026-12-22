/* ==========================================================================
   Lei Seca TRT 23 — Pacote Nível Superior FCC (AJAJ + TJAA)
   Assertivas Compostas, Exceções Sutis, Institutos Irmãos e Confrontos (†)
   100% Ancorado em Fontes Oficiais (.gov.br e .jus.br)
   ========================================================================== */

(function (global) {
  'use strict';

  const U = (global.LeiSeca && global.LeiSeca.OFFICIAL_URLS) || {};

  function hq(id, metaId, block, law, ref, stmt, ans, trap, wrong, right, literal, tip, url, srcType) {
    return {
      id, metaId, block, law,
      discipline: `Bloco ${block}`,
      level: 'Nível Superior FCC',
      sourceType: srcType || 'Lei Seca',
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

  const BANK_FCC_HARD = [
    /* ================= BLOCO 1 — CONSTITUCIONAL NÍVEL SUPERIOR (Dia 001–010) ================= */
    hq('fcc-b1-1','dia-001',1,'CF/88','Art. 5º, XVI e XIX',
      'Todos podem reunir-se pacificamente, sem armas, em locais abertos ao público, independentemente de autorização e mediante prévio aviso; contudo, tanto a dissolução compulsória quanto a suspensão das atividades de associações exigem decisão judicial transitada em julgado.',
      false,'Assertiva composta • Requisito ampliado na 2ª parte',
      'tanto a dissolução compulsória quanto a suspensão [...] exigem decisão judicial transitada em julgado',
      'exigindo-se, no primeiro caso (dissolução), o trânsito em julgado',
      'Art. 5º, XVI - todos podem reunir-se pacificamente... independentemente de autorização... sendo apenas exigido prévio aviso. XIX - as associações só poderão ser compulsoriamente dissolvidas ou ter suas atividades suspensas por decisão judicial, exigindo-se, no primeiro caso, o trânsito em julgado.',
      'Clássica FCC composta! A 1ª metade (reunião) está perfeita; o erro está na 2ª: suspender atividades NÃO exige trânsito em julgado — só a dissolução compulsória!',U.cf),

    hq('fcc-b1-2','dia-001',1,'CF/88','Art. 5º, XXIV e XXV',
      'Enquanto a desapropriação por necessidade ou utilidade pública ocorre, em regra, mediante justa e prévia indenização em dinheiro, o uso de propriedade particular pela autoridade competente em caso de iminente perigo público assegura ao proprietário indenização ulterior, se houver dano.',
      true,'Assertiva composta fiel (Desapropriação × Requisição)','','justa e prévia indenização em dinheiro [...] indenização ulterior, se houver dano',
      'Art. 5º, XXIV - desapropriação [...] mediante justa e prévia indenização em dinheiro, ressalvados os casos previstos nesta Constituição. XXV - no caso de iminente perigo público, a autoridade competente poderá usar de propriedade particular, assegurada ao proprietário indenização ulterior, se houver dano.',
      'Contraste perfeito cobrado pela FCC: Desapropriação = prévia e em dinheiro (regra). Requisição administrativa = ulterior e condicionada à ocorrência de dano.',U.cf),

    hq('fcc-b1-3','dia-001',1,'CF/88','Art. 5º, XII e XI',
      'A casa é asilo inviolável do indivíduo, admitindo-se o ingresso sem consentimento do morador a qualquer hora em caso de flagrante delito, desastre ou para prestar socorro, mas a interceptação telefônica, ainda que determinada por ordem judicial, restringe-se a fins de investigação criminal ou instrução processual penal.',
      true,'Assertiva composta fiel','','a qualquer hora (flagrante/desastre/socorro) [...] investigação criminal ou instrução processual penal',
      'Art. 5º, XI - a casa é asilo inviolável [...] salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial. XII - sigilo [...] das comunicações telefônicas, salvo, no último caso, por ordem judicial, nas hipóteses e na forma que a lei estabelecer para fins de investigação criminal ou instrução processual penal.',
      'Ambas as metades respeitam rigorosamente as ressalvas constitucionais dos incisos XI e XII!',U.cf),

    hq('fcc-b1-4','dia-002',1,'CF/88','Art. 5º, XLII, XLIII e XLIV',
      'São crimes inafiançáveis e imprescritíveis a prática do racismo e a ação de grupos armados, civis ou militares, contra a ordem constitucional e o Estado Democrático; já a tortura, o tráfico ilícito de entorpecentes, o terrorismo e os crimes hediondos são inafiançáveis e insuscetíveis de graça ou anistia, porém prescritíveis segundo o texto constitucional.',
      true,'Contraste técnico de regimes penais constitucionais','','imprescritíveis (racismo e grupos armados) × inafiançáveis e insuscetíveis de graça/anistia (3TH)',
      'Art. 5º, XLII (racismo: inafiançável e imprescritível); XLIII (3TH: inafiançáveis e insuscetíveis de graça ou anistia); XLIV (grupos armados: inafiançável e imprescritível).',
      'Questão nível superior! O texto constitucional NÃO declara os 3TH imprescritíveis (apenas RA-ÇÃO: Racismo + Ação de grupos armados)!',U.cf),

    hq('fcc-b1-5','dia-002',1,'CF/88','Art. 5º, LXX e LXXIII',
      'O mandado de segurança coletivo pode ser impetrado por organização sindical, entidade de classe ou associação, exigindo-se de todas essas entidades que estejam legalmente constituídas e em funcionamento há pelo menos um ano.',
      false,'Restrição estendida indevidamente','exigindo-se de todas essas entidades [...] há pelo menos um ano','o requisito temporal de um ano aplica-se apenas às associações (não a sindicatos nem entidades de classe)',
      'Art. 5º, LXX, b) organização sindical, entidade de classe ou associação legalmente constituída e em funcionamento há pelo menos um ano, em defesa dos interesses de seus membros ou associados.',
      'Clássica de nível superior FCC/STF! A exigência de 1 ano de funcionamento recai EXCLUSIVAMENTE sobre a associação (repare no singular: "constituída e em funcionamento")!',U.cf),

    hq('fcc-b1-6','dia-002',1,'CF/88','Art. 5º, LI e LII',
      'O brasileiro naturalizado pode ser extraditado por crime comum praticado antes da naturalização ou por comprovado envolvimento em tráfico ilícito de entorpecentes praticado a qualquer tempo; já o estrangeiro pode ser extraditado por crime comum, mas não por crime político ou de opinião.',
      true,'Assertiva composta fiel','','crime comum antes da naturalização ou tráfico a qualquer tempo [...] estrangeiro não por crime político ou de opinião',
      'Art. 5º, LI - nenhum brasileiro será extraditado, salvo o naturalizado, em caso de crime comum, praticado antes da naturalização, ou de comprovado envolvimento em tráfico ilícito de entorpecentes e drogas afins, na forma da lei. LII - não será concedida extradição de estrangeiro por crime político ou de opinião.',
      'Resumo cirúrgico dos incisos LI e LII sem nenhuma falha!',U.cf),

    hq('fcc-b1-7','dia-003',1,'CF/88','Art. 12, § 4º (EC 131/2023)',
      'Após a Emenda Constitucional nº 131/2023, a simples aquisição voluntária de outra nacionalidade originária ou derivada acarreta automaticamente a perda da nacionalidade brasileira, salvo reconhecimento de nacionalidade originária pela lei estrangeira.',
      false,'Regra revogada pela EC 131/2023','simples aquisição voluntária [...] acarreta automaticamente a perda','exige pedido expresso de perda perante autoridade brasileira competente, ressalvadas situações que acarretem apatridia',
      'Art. 12, § 4º Será declarada a perda da nacionalidade do brasileiro que: I - tiver cancelada sua naturalização, por sentença judicial, em virtude de fraude relacionada ao processo de naturalização ou de atentado contra a ordem constitucional e o Estado Democrático; II - fizer pedido expresso de perda da nacionalidade brasileira perante autoridade brasileira competente, ressalvadas situações que acarretem apatridia. (EC nº 131/2023)',
      'Armadilha mortal de atualização! A regra antiga caiu em outubro/2023: hoje adquirir outra nacionalidade NÃO faz perder a brasileira automaticamente — exige PEDIDO EXPRESSO!',U.cf),

    hq('fcc-b1-8','dia-003',1,'CF/88','Art. 14, §§ 6º e 7º e Art. 16',
      'Para concorrer a outro cargo, o Governador deve renunciar ao mandato até seis meses antes do pleito; já a lei que alterar o processo eleitoral entra em vigor na data de sua publicação, não se aplicando à eleição que ocorra até um ano da data de sua vigência.',
      true,'Assertiva composta fiel (Desincompatibilização + Anterioridade Eleitoral)','','renunciar até seis meses antes [...] entra em vigor na data de sua publicação, não se aplicando até um ano',
      'Art. 14, § 6º [...] devem renunciar aos respectivos mandatos até seis meses antes do pleito. Art. 16. A lei que alterar o processo eleitoral entrará em vigor na data de sua publicação, não se aplicando à eleição que ocorra até um ano da data de sua vigência.',
      'Fique atento ao Art. 16: vigência = imediata (data da publicação); eficácia = só para eleições após 1 ano!',U.cf),

    hq('fcc-b1-9','dia-004',1,'CF/88','Art. 22, parágrafo único e Art. 24, §§ 1º a 4º',
      'Enquanto lei complementar pode autorizar os Estados a legislar sobre questões específicas das matérias de competência privativa da União, no âmbito da competência concorrente a superveniência de lei federal sobre normas gerais revoga a lei estadual no que lhe for contrário.',
      false,'Assertiva composta • Instituto trocado na 2ª parte','revoga a lei estadual','suspende a eficácia da lei estadual, no que lhe for contrário',
      'Art. 22, parágrafo único. Lei complementar poderá autorizar os Estados a legislar sobre questões específicas... Art. 24, § 4º A superveniência de lei federal sobre normas gerais suspende a eficácia da lei estadual, no que lhe for contrário.',
      'A 1ª parte (Art. 22, parágrafo único) te dá confiança, e a 2ª parte troca "suspende a eficácia" por "revoga"!',U.cf),

    hq('fcc-b1-10','dia-005',1,'CF/88','Art. 37, V e XIX e Art. 41, § 3º',
      'As funções de confiança são exercidas exclusivamente por servidores ocupantes de cargo efetivo; e, extinto o cargo ou declarada sua desnecessidade, o servidor estável ficará em disponibilidade com remuneração integral até seu adequado aproveitamento em outro cargo.',
      false,'Assertiva composta • Termo trocado na 2ª parte','remuneração integral','remuneração proporcional ao tempo de serviço',
      'Art. 37, V - as funções de confiança, exercidas exclusivamente por servidores ocupantes de cargo efetivo... Art. 41, § 3º Extinto o cargo ou declarada a sua desnecessidade, o servidor estável ficará em disponibilidade, com remuneração proporcional ao tempo de serviço, até seu adequado aproveitamento em outro cargo.',
      'Disponibilidade do estável = remuneração PROPORCIONAL ao tempo de serviço (nunca integral!).',U.cf),

    hq('fcc-b1-11','dia-005',1,'CF/88','Art. 37, § 6º e Art. 38, III',
      'As pessoas jurídicas de direito privado prestadoras de serviços públicos respondem objetivamente pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso nos casos de dolo ou culpa; e o servidor investido no mandato de Vereador, havendo compatibilidade de horários, acumulará as vantagens do cargo com a remuneração do mandato.',
      true,'Assertiva composta fiel','','prestadoras de serviços públicos respondem objetivamente [...] regresso dolo ou culpa [...] Vereador acumula se compatível',
      'Art. 37, § 6º [...] prestadoras de serviços públicos responderão pelos danos [...] assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa. Art. 38, III - investido no mandato de Vereador, havendo compatibilidade de horários, perceberá as vantagens de seu cargo, emprego ou função, sem prejuízo da remuneração do cargo eletivo.',
      'Lembre-se: empresas estatais exploradoras de atividade econômica NÃO entram no § 6º — só as prestadoras de serviços públicos!',U.cf),

    hq('fcc-b1-12','dia-006',1,'CF/88','Art. 60, § 1º e Art. 62, § 1º, I, "b"',
      'A Constituição não pode ser emendada na vigência de intervenção federal, estado de defesa ou estado de sítio; e é vedada a edição de medida provisória sobre direito penal, processual penal, processual civil e direito do trabalho.',
      false,'Acréscimo sutil na lista de vedações de MP','e direito do trabalho','direito do trabalho e direito civil NÃO são vedados para medida provisória',
      'Art. 62, § 1º É vedada a edição de medidas provisórias sobre matéria: I - relativa a: [...] b) direito penal, processual penal e processual civil.',
      'Pegadinha clássica de TRT! Medida Provisória PODE legislar sobre Direito do Trabalho e Direito Civil (é vedado apenas Penal, Proc. Penal e Proc. Civil)!',U.cf),

    hq('fcc-b1-13','dia-007',1,'CF/88','Art. 95, I; Art. 103-A e Art. 111-A (EC 122/22)',
      'A vitaliciedade no primeiro grau adquire-se após dois anos de exercício, a aprovação de súmula vinculante exige decisão de dois terços dos membros do STF, e os vinte e sete Ministros do TST são escolhidos dentre brasileiros com mais de trinta e cinco e menos de setenta anos de idade.',
      true,'Assertiva composta nível superior (3 artigos + EC 122/22)','','dois anos (vitaliciedade) [...] dois terços (SV) [...] 27 Ministros do TST com mais de 35 e menos de 70 anos',
      'Art. 95, I (vitaliciedade: 2 anos); Art. 103-A (SV: 2/3 do STF); Art. 111-A (TST: 27 Ministros, >35 e <70 anos pela EC 122/2022).',
      'Três números que a FCC adora misturar na mesma questão: 2 anos (vitaliciedade), 2/3 (SV) e 35 a 70 anos (EC 122/22)!',U.cf),

    hq('fcc-b1-14','dia-007',1,'CF/88','Art. 111-A, § 2º, II e Art. 115',
      'O Conselho Superior da Justiça do Trabalho (CSJT) exerce a supervisão administrativa, orçamentária, financeira e patrimonial da Justiça do Trabalho de primeiro e segundo graus, bem como do próprio TST, com decisões de efeito vinculante.',
      false,'Acréscimo indevido de competência','bem como do próprio TST','da Justiça do Trabalho de primeiro e segundo graus (não supervisiona o TST)',
      'Art. 111-A, § 2º, II - o Conselho Superior da Justiça do Trabalho, cabendo-lhe exercer, na forma da lei, a supervisão administrativa, orçamentária, financeira e patrimonial da Justiça do Trabalho de primeiro e segundo graus, como órgão central do sistema, cujas decisões terão efeito vinculante.',
      'O CSJT funciona JUNTO ao TST e supervisiona apenas 1º e 2º graus (Varas e TRTs) — NÃO supervisiona o próprio TST!',U.cf),

    hq('fcc-b1-15','dia-009',1,'Lei 9.868/99','Art. 5º, Art. 11 § 1º e Art. 27',
      'Proposta a ADI, não se admitirá desistência; a medida cautelar será concedida, em regra, com efeito ex nunc; e a modulação temporal dos efeitos da declaração de inconstitucionalidade exige maioria absoluta dos membros do STF.',
      false,'Assertiva composta • Quórum trocado no final','maioria absoluta dos membros do STF','maioria de dois terços de seus membros',
      'Lei 9.868/99, Art. 5º (vedada desistência); Art. 11, § 1º (cautelar: regra ex nunc); Art. 27 (modulação: maioria de dois terços de seus membros).',
      'Quórum para declarar inconstitucionalidade = maioria absoluta (6 Ministros). Quórum para MODULAR efeitos (Art. 27) = 2/3 (8 Ministros)!',U.adi),

    hq('fcc-b1-16','dia-010',1,'Lei 9.882/99 + CF','Art. 4º § 1º e CF Art. 103 § 3º',
      'Não será admitida ADPF quando houver qualquer outro meio eficaz de sanar a lesividade; porém, ao contrário da ADI, a ADPF admite impugnação de lei municipal e de direito pré-constitucional, desde que relevante a controvérsia constitucional.',
      true,'Assertiva composta fiel (Subsidiariedade + Objeto da ADPF)','','qualquer outro meio eficaz [...] lei municipal e direito pré-constitucional',
      'Lei 9.882/99, Art. 1º, parágrafo único, I (lei federal, estadual ou municipal, incluídos os anteriores à Constituição) e Art. 4º, § 1º (subsidiariedade).',
      'Perfeita síntese de nível AJAJ sobre os requisitos da ADPF!',U.adpf),

    /* ================= BLOCO 2 — DIREITO DO TRABALHO NÍVEL SUPERIOR ================= */
    hq('fcc-b2-1','dia-012',2,'CLT','Art. 2º, § 3º e Art. 10-A',
      'O sócio retirante responde subsidiariamente pelas obrigações trabalhistas relativas ao período em que figurou como sócio em ações ajuizadas até dois anos após averbada a modificação do contrato, respondendo, porém, solidariamente com os demais quando ficar comprovada fraude na alteração societária.',
      true,'Regra geral + Exceção do parágrafo único','','subsidiariamente até dois anos [...] solidariamente quando comprovada fraude',
      'CLT, Art. 10-A (subsidiariamente até 2 anos) e parágrafo único: O sócio retirante responderá solidariamente com os demais quando ficar comprovada fraude na alteração societária decorrente da modificação do contrato.',
      'A FCC adora testar o parágrafo único do Art. 10-A: regra = subsidiária (2 anos); fraude comprovada = SOLIDÁRIA!',U.clt),

    hq('fcc-b2-2','dia-013',2,'CLT','Art. 59, §§ 2º, 5º e 6º',
      'O regime de compensação de jornada no mesmo mês pode ser ajustado por acordo individual tácito ou escrito, o banco de horas com compensação em até seis meses exige acordo individual escrito, e o banco de horas anual exige convenção ou acordo coletivo de trabalho.',
      true,'Escada completa do Art. 59 da CLT','','mesmo mês (tácito ou escrito) | até 6 meses (individual escrito) | até 1 ano (ACT/CCT)',
      'CLT, Art. 59, § 2º (1 ano: ACT/CCT), § 5º (6 meses: acordo individual escrito) e § 6º (mesmo mês: acordo individual tácito ou escrito).',
      'Se você domina essa escadinha de 3 degraus do Art. 59, mata qualquer questão da FCC sobre banco de horas!',U.clt),

    hq('fcc-b2-3','dia-017',2,'CLT','Art. 461, §§ 1º e 2º',
      'Para a equiparação salarial na CLT, exige-se trabalho de igual valor prestado ao mesmo empregador e no mesmo estabelecimento empresarial, entre empregados cuja diferença de tempo de serviço para o mesmo empregador não seja superior a quatro anos e a diferença de tempo na função não seja superior a dois anos.',
      true,'Literalidade rigorosa pós-Reforma (Art. 461)','','mesmo estabelecimento [...] até 4 anos no empregador e até 2 anos na função',
      'CLT, Art. 461, caput (mesmo estabelecimento empresarial) e § 1º (diferença de tempo de serviço para o mesmo empregador <= 4 anos e na função <= 2 anos).',
      'Confronto com Súmula 6†: antes bastava "mesma localidade"; hoje a CLT exige "MESMO ESTABELECIMENTO EMPRESARIAL" + 4 anos empresa / 2 anos função!',U.clt),

    hq('fcc-b2-4','dia-019',2,'CLT','Art. 484-A e Art. 477, § 6º',
      'Na extinção do contrato de trabalho por acordo mútuo (distrato), o empregado recebe por metade o aviso prévio (se trabalhado ou indenizado) e a multa do FGTS (20%), podendo movimentar até 80% do FGTS, sem direito ao Seguro-Desemprego.',
      false,'Detalhe cirúrgico no aviso prévio','se trabalhado ou indenizado','o aviso prévio, se indenizado (se trabalhado, é integral!)',
      'CLT, Art. 484-A, I - por metade: a) o aviso prévio, se indenizado; e b) a indenização sobre o saldo do FGTS.',
      'Pegadinha de nível altíssimo da FCC! No distrato do Art. 484-A, o aviso prévio só cai pela metade SE INDENIZADO (se trabalhado, o empregado trabalha e recebe integralmente!).',U.clt),

    hq('fcc-b2-5','dia-022',2,'CLT','Art. 611-B, Art. 614 § 3º e Art. 620',
      'As condições estabelecidas em acordo coletivo de trabalho sempre prevalecerão sobre as estipuladas em convenção coletiva de trabalho, admitindo-se, porém, que norma coletiva reduza o valor dos depósitos mensais e da indenização rescisória do FGTS.',
      false,'Assertiva composta • Objeto ilícito do Art. 611-B','reduza o valor dos depósitos mensais e da indenização rescisória do FGTS','constitui objeto ilícito de convenção ou acordo coletivo a supressão ou redução do FGTS (Art. 611-B, III)',
      'CLT, Art. 620 (ACT sempre prevalece sobre CCT) e Art. 611-B, III (objeto ilícito suprimir ou reduzir valor dos depósitos mensais e indenização rescisória do FGTS).',
      'A 1ª metade (Art. 620) é verdadeira; a 2ª viola diretamente o Art. 611-B, III da CLT!',U.clt),

    /* ================= BLOCO 3 — PROCESSO DO TRABALHO NÍVEL SUPERIOR ================= */
    hq('fcc-b3-1','dia-030',3,'CLT (Processo)','Art. 791-A, §§ 3º e 5º e Art. 775',
      'No Processo do Trabalho, os prazos são contados em dias úteis, são devidos honorários de sucumbência inclusive na reconvenção (entre 5% e 15%) e, na procedência parcial, o juiz arbitrará honorários recíprocos, vedada a compensação.',
      true,'Assertiva composta fiel (Arts. 775 e 791-A CLT)','','dias úteis [...] inclusive na reconvenção [...] vedada a compensação',
      'CLT, Art. 775 (dias úteis) e Art. 791-A, caput (5% a 15%), § 3º (vedada compensação) e § 5º (devidos também na reconvenção).',
      'Todos os 3 comandos estão 100% fiéis à literalidade da CLT!',U.clt),

    hq('fcc-b3-2','dia-032',3,'CLT (Processo)','Art. 852-A, parágrafo único e Art. 855-B',
      'As empresas públicas e sociedades de economia mista estão excluídas do procedimento sumaríssimo trabalhista, assim como a Administração Pública direta, autárquica e fundacional.',
      false,'Extensão indevida de exclusão legal','As empresas públicas e sociedades de economia mista estão excluídas','Estão excluídas apenas a Administração Pública direta, autárquica e fundacional',
      'CLT, Art. 852-A, parágrafo único. Estão excluídas do procedimento sumaríssimo as demandas em que é parte a Administração Pública direta, autárquica e fundacional.',
      'Clássica da FCC! Empresas públicas e sociedades de economia mista (estatais de direito privado) PODEM figurar no rito sumaríssimo!',U.clt),

    hq('fcc-b3-3','dia-034',3,'CLT (Processo)','Art. 878 e Art. 884, caput',
      'A execução trabalhista pode ser promovida de ofício pelo juiz apenas quando as partes não estiverem representadas por advogado, e, garantida a execução ou penhorados os bens, terá o executado cinco dias para apresentar embargos à execução.',
      true,'Assertiva composta fiel (Arts. 878 e 884 CLT)','','de ofício apenas sem advogado [...] garantida a execução, 5 dias para embargos',
      'CLT, Art. 878 (execução de ofício apenas sem advogado) e Art. 884 (garantida a execução ou penhorados os bens, prazo de 5 dias para embargos).',
      'Contraste com CPC (Art. 914/915): no CPC são 15 dias e independe de garantia do juízo!',U.clt),

    hq('fcc-b3-4','dia-035',3,'CLT (Processo)','Art. 896, §§ 2º e 9º',
      'Nas causas sujeitas ao procedimento sumaríssimo, admite-se recurso de revista por contrariedade a súmula do TST, a orientação jurisprudencial do TST, a súmula vinculante do STF ou por violação direta da Constituição Federal.',
      false,'Acréscimo sutil e mortal (OJ do TST)','a orientação jurisprudencial do TST','somente súmula do TST, súmula vinculante do STF ou violação direta da Constituição Federal (NÃO cabe por OJ!)',
      'CLT, Art. 896, § 9º Nas causas sujeitas ao procedimento sumaríssimo, somente será admitido recurso de revista por contrariedade a súmula de jurisprudência uniforme do Tribunal Superior do Trabalho ou a súmula vinculante do Supremo Tribunal Federal e por violação direta da Constituição Federal.',
      'Súmula 442 TST + Art. 896, § 9º CLT: no sumaríssimo NÃO cabe Recurso de Revista por contrariedade a OJ do TST nem por ofensa a lei federal!',U.clt),

    /* ================= BLOCO 4 — DIREITO ADMINISTRATIVO NÍVEL SUPERIOR ================= */
    hq('fcc-b4-1','dia-043',4,'Lei 9.784/99','Art. 64, parágrafo único e Art. 65, parágrafo único',
      'No processo administrativo federal, tanto no recurso administrativo quanto na revisão do processo disciplinar ou sancionador é expressamente vedada a reformatio in pejus (agravamento da situação do recorrente/interessado).',
      false,'Confusão entre Recurso × Revisão (Arts. 64 e 65)','tanto no recurso administrativo quanto na revisão [...] é expressamente vedada','no RECURSO pode haver gravame (cientificado o recorrente); apenas na REVISÃO é vedado o agravamento da sanção',
      'Lei 9.784/99, Art. 64, parágrafo único: Se da aplicação do disposto neste artigo puder decorrer gravame à situação do recorrente, este deverá ser cientificado para que formule suas alegações antes da decisão. Art. 65, parágrafo único: Da revisão do processo não poderá resultar agravamento da sanção.',
      'Pegadinha nº 1 da Lei 9.784 em nível superior! Recurso (Art. 64) ADMITE reformatio in pejus (com ciência prévia). Revisão (Art. 65) VEDA!',U.l9784),

    hq('fcc-b4-2','dia-046',4,'Lei 8.112/90','Art. 142, §§ 1º e 3º',
      'Na Lei nº 8.112/90, o prazo de prescrição da ação disciplinar começa a correr da data em que o fato foi praticado, e a abertura de sindicância ou a instauração de processo disciplinar suspende a prescrição até a decisão final.',
      false,'Duas pegadinhas cirúrgicas (Início + Interrupção)','da data em que o fato foi praticado [...] suspende a prescrição','da data em que o fato se tornou conhecido [...] interrompe a prescrição',
      'Lei 8.112/90, Art. 142, § 1º O prazo de prescrição começa a correr da data em que o fato se tornou conhecido. § 3º A abertura de sindicância ou a instauração de processo disciplinar interrompe a prescrição, até a decisão final proferida por autoridade competente.',
      'Duas clássicas de nível superior na 8.112: (1) conta do CONHECIMENTO do fato; (2) sindicância punitiva/PAD INTERROMPE a prescrição (e após 140 dias volta a correr por inteiro — Súmula 635 STJ)!',U.l8112),

    hq('fcc-b4-3','dia-052',4,'Lei 14.133/21','Art. 94 e Art. 125',
      'Na Nova Lei de Licitações, a divulgação no PNCP é condição indispensável para a validade do contrato administrativo, e o contratado fica obrigado a aceitar acréscimos ou supressões de até 25% do valor inicial atualizado, ou de até 50% no caso de reforma de edifício ou equipamento.',
      false,'Termo jurídico cirúrgico trocado (Validade × Eficácia)','condição indispensável para a validade','condição indispensável para a eficácia do contrato e de seus aditamentos',
      'Lei 14.133/21, Art. 94. A divulgação no Portal Nacional de Contratações Públicas (PNCP) é condição indispensável para a eficácia do contrato e de seus aditamentos... Art. 125 (25% geral / 50% reforma para acréscimos).',
      'Pegadinha fina de nível AJAJ/TJAA: PNCP é condição de EFICÁCIA (não de validade!), e o limite de 50% na reforma é para ACRÉSCIMOS!',U.l14133),

    hq('fcc-b4-4','dia-054',4,'Lei 8.429/92 (LIA)','Art. 11 e Art. 23, § 5º (Lei 14.230/21)',
      'Com a reforma da Lei nº 14.230/2021, o rol de atos de improbidade que atentam contra os princípios da Administração Pública (art. 11) passou a ser taxativo, e, interrompida a prescrição de oito anos, o prazo recomeça a correr do dia da interrupção pela metade (quatro anos).',
      true,'Literalidade rigorosa da Nova LIA','','rol do art. 11 taxativo [...] interrompida, recomeça pela metade (4 anos)',
      'Lei 8.429/92, Art. 11 (rol taxativo — suprimiu "notadamente") e Art. 23, § 5º Interrompida a prescrição, o prazo recomeça a correr do dia da interrupção, pela metade do prazo previsto no caput deste artigo [4 anos].',
      'Repare: Arts. 9º e 10 mantiveram "notadamente" (exemplificativos), enquanto o Art. 11 passou a ser TAXATIVO!',U.lia),

    /* ================= BLOCO 6, 7, 8 — TJAA / AJAJ NÍVEL SUPERIOR ================= */
    hq('fcc-b6-1','dia-079',6,'LC 101/00 (LRF)','Art. 20, I e Art. 22, parágrafo único',
      'Na LRF, o limite máximo de despesa com pessoal do Poder Judiciário da União é de 6% da receita corrente líquida, e, se a despesa total exceder a 90% desse limite (limite prudencial), ficam automaticamente vedados a concessão de vantagem, o provimento de cargo público e a contratação de hora extra.',
      false,'Percentual trocado (Alerta 90% × Prudencial 95%)','exceder a 90% desse limite (limite prudencial)','exceder a 95% (noventa e cinco por cento) do limite (90% é o limite de alerta do Art. 59!)',
      'LC 101/00 (LRF), Art. 20, I, "b" (6% Judiciário União) e Art. 22, parágrafo único: Se a despesa total com pessoal exceder a 95% (noventa e cinco por cento) do limite, são vedados ao Poder ou órgão referido no art. 20 que houver incorrido no excesso...',
      'Escada da LRF (TJAA): 90% = Alerta do TCU/TCE | 95% = Limite PRUDENCIAL (veda aumento/provimento/hora extra) | 100% = Limite Máximo!',U.lrf),

    hq('fcc-b7-1','dia-083',7,'CC/2002','Art. 167, Art. 169 e Art. 178',
      'O negócio jurídico simulado é nulo e não é suscetível de confirmação nem convalesce pelo decurso do tempo; já o negócio jurídico celebrado com erro, dolo, coação, estado de perigo ou lesão é anulável, no prazo decadencial de quatro anos.',
      true,'Contraste cirúrgico Nulidade × Anulabilidade','','simulação = nulo (não convalesce) × demais defeitos = anulável (4 anos decadência)',
      'CC/2002, Art. 167 (simulado é nulo), Art. 169 (o negócio jurídico nulo não é suscetível de confirmação, nem convalesce pelo decurso do tempo) e Art. 178 (decadência de 4 anos para anulação).',
      'Domínio completo do regime de invalidades no Código Civil (AJAJ)!',U.cc),

    hq('fcc-b8-1','dia-101',8,'CPC/2015','Art. 304, §§ 5º e 6º e Art. 311',
      'A decisão que concede a tutela antecipada antecedente e se torna estável faz coisa julgada material após o transcurso do prazo de dois anos; já a tutela de evidência será concedida independentemente da demonstração de perigo de dano ou de risco ao resultado útil do processo.',
      false,'Assertiva composta • Erro clássico na 1ª metade (Art. 304, § 6º)','faz coisa julgada material','A decisão que concede a tutela não fará coisa julgada (Art. 304, § 6º)',
      'CPC/2015, Art. 304, § 6º A decisão que concede a tutela não fará coisa julgada, mas a estabilidade dos respectivos efeitos só será afastada por decisão que a revir, reformar ou invalidar, proferida em ação ajuizada por uma das partes. Art. 311 (tutela de evidência independe de perigo de dano).',
      'Clássica de AJAJ! A estabilização do Art. 304 NÃO faz coisa julgada (§ 6º) — mesmo após os 2 anos do § 5º, o texto literal diz expressamente que não faz coisa julgada!',U.cpc),

    /* ================= BLOCO 10 — CONFRONTOS SÚMULAS × REFORMA / STF (†) ================= */
    hq('fcc-b10-1','meta-j04',10,'TST / STF','Súmula 331, V + Temas 246 e 1.118 STF',
      'A responsabilidade subsidiária da Administração Pública na terceirização não decorre do mero inadimplemento das obrigações trabalhistas pela prestadora de serviços, exigindo-se a demonstração de conduta culposa na fiscalização do contrato.',
      true,'Jurisprudência consolidada TST + STF','','não decorre do mero inadimplemento, exigindo-se conduta culposa na fiscalização',
      'Súmula 331, V TST + STF Temas 246 e 1.118: A responsabilidade subsidiária do ente público não decorre de mero inadimplemento; exige comprovação de comportamento negligente/falha na fiscalização.',
      'Atenção ao Tema 1.118 (STF, 2025): o STF fixou que NÃO há responsabilidade automática e o ônus de provar a falha na fiscalização (comportamento sistematicamente negligente) é da parte autora/trabalhador!',U.tstSum,'TST / STF'),

    hq('fcc-b10-2','meta-j06',10,'TST / STF','Súmula 450 TST × ADPF 501',
      'Ainda que o empregado usufrua as férias dentro do período concessivo, o atraso no pagamento da remuneração das férias além do prazo de dois dias antes do início do gozo impõe o pagamento em dobro da respectiva remuneração, conforme entendimento vigente do STF.',
      false,'Confronto † (Súmula 450 derrubada pela ADPF 501)','impõe o pagamento em dobro [...] conforme entendimento vigente do STF','O STF, na ADPF 501, declarou INCONSTITUCIONAL a Súmula 450 do TST — não há mais dobra pelo mero atraso no pagamento!',
      'STF — ADPF 501: Declarou inconstitucional a Súmula 450 do TST, por criar sanção não prevista no art. 137 da CLT (a dobra aplica-se apenas à concessão das férias fora do período concessivo).',
      'Questão nível superior FCC pura! A banca cobra a redação antiga da Súmula 450 para ver se você sabe que a ADPF 501 a derrubou!',U.stfJur,'STF ADPF 501'),

    hq('fcc-b10-3','meta-j09',10,'TST','OJ 394 SDI-1 (Nova Redação 2023)',
      'A majoração do valor do repouso semanal remunerado, em razão da integração das horas extras habitualmente prestadas, não repercute no cálculo das férias, da gratificação natalina, do aviso prévio e do FGTS, sob pena de caracterização de bis in idem.',
      false,'Confronto † (Redação ANTIGA da OJ 394 superada em 2023!)','não repercute [...] sob pena de bis in idem','DEVE REPERCUTIR [...] não se cogitando de bis in idem (para horas extras a partir de 20/03/2023)',
      'OJ 394 da SBDI-1 do TST (Nova redação — IRR Tema 9, 2023): I. A majoração do valor do repouso semanal remunerado decorrente da integração das horas extras habituais deve repercutir no cálculo [...] das férias, da gratificação natalina, do aviso prévio e do FGTS, não se cogitando de bis in idem. II. Aplica-se às horas extras trabalhadas a partir de 20/03/2023.',
      'Essa é A pegadinha de concurso de TRT! A redação antiga da OJ 394 foi superada em 20/03/2023: agora REPERCUTE e NÃO há bis in idem!',U.tstSum,'OJ TST (Atualizada)'),

    hq('fcc-b10-4','meta-j16',10,'STF / TST','OJ 247, I TST × Tema 1.022 STF (2024)',
      'As empresas públicas e as sociedades de economia mista exploradoras de atividade econômica em regime concorrencial podem dispensar seus empregados concursados imotivadamente, dispensada qualquer formalidade de motivação, conforme jurisprudência atual do STF.',
      false,'Confronto † (OJ 247, I superada pelo Tema 1.022 STF!)','dispensada qualquer formalidade de motivação','têm o dever jurídico de motivar, em ato formal, a demissão de seus empregados concursados (Tema 1.022 STF)',
      'STF — Tema 1.022 (RE 688.267, 2024): As empresas públicas e as sociedades de economia mista, sejam elas prestadoras de serviço público ou exploradoras de atividade econômica, ainda que em regime concorrencial, têm o dever jurídico de motivar, em ato formal, a demissão de seus empregados concursados, não se exigindo processo administrativo.',
      'Super atualização do STF (Tema 1.022)! Não exige PAD nem estabilidade do Art. 41, mas EXIGE MOTIVAÇÃO EM ATO FORMAL!',U.stfJur,'STF Tema 1.022')
  ];

  global.LeiSeca = global.LeiSeca || {};
  global.LeiSeca.BANK_FCC_HARD = BANK_FCC_HARD;
})(window);
