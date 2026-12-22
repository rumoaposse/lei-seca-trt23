/* ==========================================================================
   Blocos 6, 7, 8, 9 e 10 — Dia 077 a Dia 120 + Meta J01 a Meta J20
   100% Baseado em Lei Seca, Súmulas, OJs e Precedentes Oficiais (.gov.br / .jus.br)
   ========================================================================== */

(function (global) {
  'use strict';

  const U = (global.LeiSeca && global.LeiSeca.OFFICIAL_URLS) || {};

  function q(id, metaId, block, law, ref, stmt, ans, trap, wrong, right, literal, tip, url, srcType) {
    const names = {
      6: 'Bloco 6 — Adm. Pública: Arquivologia e Orçamento',
      7: 'Bloco 7 — Direito Civil',
      8: 'Bloco 8 — Direito Processual Civil',
      9: 'Bloco 9 — Noções de Direito Previdenciário',
      10: 'Bloco 10 — Súmulas, OJs e Jurisprudência'
    };
    return {
      id, metaId, block, law,
      discipline: names[block],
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

  const BANK_BLOCOS6A10 = [
    /* ================= BLOCO 6 — ARQUIVOLOGIA E ORÇAMENTO (TJAA: Dia 077–080) ================= */
    q('b6-77a','dia-077',6,'Lei 8.159/91','Art. 8º e Art. 10',
      'Os documentos de valor permanente são inalienáveis e imprescritíveis, e a eliminação de documentos produzidos por instituições públicas será realizada mediante autorização da instituição arquivística pública.',
      true,'Literalidade correta','','inalienáveis e imprescritíveis [...] autorização da instituição arquivística pública',
      'Lei 8.159/91, Art. 9º A eliminação de documentos produzidos por instituições públicas e de caráter público será realizada mediante autorização da instituição arquivística pública, na sua específica esfera de competência. Art. 10. Os documentos de valor permanente são inalienáveis e imprescritíveis.',
      'Teoria das 3 idades (Art. 8º): Corrente (uso frequente) → Intermediário (guarda precaucional) → Permanente (valor histórico/probatório — NUNCA se elimina!).',U.arq),

    q('b6-78a','dia-078',6,'Lei 4.320/64','Arts. 58 a 64 e CF Art. 165',
      'A execução da despesa pública obedece aos estágios do empenho, da liquidação e do pagamento, sendo vedada a realização de despesa sem prévio empenho.',
      true,'Literalidade correta','','vedada a realização de despesa sem prévio empenho',
      'Lei 4.320/64, Art. 60. É vedada a realização de despesa sem prévio empenho. Art. 62. O pagamento da despesa só será efetuado quando ordenado após sua regular liquidação.',
      'Estágios da despesa pública (Lei 4.320): Empenho (Art. 58) → Liquidação (Art. 63) → Pagamento (Art. 64).',U.l4320),

    q('b6-79a','dia-079',6,'LC 101/00 (LRF)','Art. 19 e Art. 20, I, "b"',
      'Na Lei de Responsabilidade Fiscal, a despesa total com pessoal não poderá exceder 50% da receita corrente líquida na União (com limite de 6% para o Poder Judiciário) e 60% nos Estados e Municípios.',
      true,'Literalidade correta','','50% União (6% Judiciário) e 60% Estados e Municípios',
      'LC 101/00 (LRF), Art. 19. Para os fins do disposto no caput do art. 169 da Constituição, a despesa total com pessoal, em cada período de apuração e em cada ente da Federação, não poderá exceder os percentuais da receita corrente líquida, a seguir discriminados: I - União: 50%; II - Estados: 60%; III - Municípios: 60%. Art. 20, I, b) 6% (seis por cento) para o Judiciário.',
      'Limite prudencial = 95% do limite máximo (Art. 22, parágrafo único). Limite de alerta = 90%!',U.lrf),

    q('b6-80a','dia-080',6,'LC 101/00 (LRF)','Art. 42, caput',
      'É vedado ao titular de Poder ou órgão, nos últimos dois quadrimestres do seu mandato, contrair obrigação de despesa que não possa ser cumprida integralmente dentro dele, ou que tenha parcelas a serem pagas no exercício seguinte sem que haja suficiente disponibilidade de caixa.',
      true,'Literalidade correta','','últimos dois quadrimestres do seu mandato',
      'LC 101/00 (LRF), Art. 42. É vedado ao titular de Poder ou órgão referido no art. 20, nos últimos dois quadrimestres do seu mandato, contrair obrigação de despesa que não possa ser cumprida integralmente dentro dele, ou que tenha parcelas a serem pagas no exercício seguinte sem que haja suficiente disponibilidade de caixa para este efeito.',
      'Clássica da FCC! Últimos 2 quadrimestres = últimos 8 meses do mandato!',U.lrf),

    /* ================= BLOCO 7 — DIREITO CIVIL (AJAJ: Dia 081–096) ================= */
    q('b7-81a','dia-081',7,'CC/2002','Art. 2º e Art. 3º (Lei 13.146/15)',
      'A personalidade civil começa do nascimento com vida, e são absolutamente incapazes de exercer pessoalmente os atos da vida civil apenas os menores de dezesseis anos.',
      true,'Literalidade correta','','nascimento com vida [...] apenas os menores de dezesseis anos',
      'CC/2002, Art. 2º A personalidade civil da pessoa começa do nascimento com vida; mas a lei põe a salvo, desde a concepção, os direitos do nascituro. Art. 3º São absolutamente incapazes de exercer pessoalmente os atos da vida civil os menores de 16 (dezesseis) anos.',
      'Após a LBI (Lei 13.146/2015), o ÚNICO caso de incapacidade absoluta no Código Civil é o menor de 16 anos!',U.cc),

    q('b7-82a','dia-082',7,'CC/2002','Art. 100 a Art. 102',
      'Os bens públicos de uso comum do povo e os de uso especial são inalienáveis enquanto conservarem a sua qualificação, e os bens públicos dominicais não estão sujeitos a usucapião.',
      true,'Literalidade correta','','bens públicos não estão sujeitos a usucapião',
      'CC/2002, Art. 100. Os bens públicos de uso comum do povo e os de uso especial são inalienáveis, enquanto conservarem a sua qualificação, na forma que a lei determinar. Art. 101. Os bens públicos dominicais podem ser alienados, observadas as exigências da lei. Art. 102. Os bens públicos não estão sujeitos a usucapião.',
      'Os dominicais PODEM ser alienados (observada a lei), mas NENHUM bem público (nem dominical!) sofre usucapião!',U.cc),

    q('b7-83a','dia-083',7,'CC/2002','Art. 167 e Art. 178',
      'É nulo o negócio jurídico simulado, mas subsistirá o que se dissimulou, se válido for na substância e na forma; e é de quatro anos o prazo de decadência para pleitear a anulação do negócio jurídico por erro, dolo, coação, estado de perigo ou lesão.',
      true,'Literalidade correta','','nulo o negócio simulado [...] quatro anos de decadência',
      'CC/2002, Art. 167. É nulo o negócio jurídico simulado, mas subsistirá o que se dissimulou, se válido for na substância e na forma. Art. 178. É de quatro anos o prazo de decadência para pleitear-se a anulação do negócio jurídico...',
      'Simulação = NULIDADE ABSOLUTA (não prescreve/decai!). Demais defeitos (erro, dolo, coação, lesão, estado de perigo, fraude contra credores) = ANULABILIDADE (decadência em 4 anos).',U.cc),

    q('b7-84a','dia-084',7,'CC/2002','Art. 205 e Art. 206, § 3º, V',
      'A prescrição ocorre em dez anos, quando a lei não lhe haja fixado prazo menor, e prescreve em três anos a pretensão de reparação civil.',
      true,'Literalidade correta','','dez anos (regra geral) [...] três anos (reparação civil)',
      'CC/2002, Art. 205. A prescrição ocorre em dez anos, quando a lei não lhe haja fixado prazo menor. Art. 206, § 3º Em três anos: [...] V - a pretensão de reparação civil.',
      'Atenção: reparação civil contra particular = 3 anos (CC Art. 206, § 3º, V). Contra a Fazenda Pública = 5 anos (Decreto 20.910/32)!',U.cc),

    q('b7-85a','dia-085',7,'CC/2002','Art. 265',
      'A solidariedade presume-se nas obrigações contratuais com pluralidade de devedores.',
      false,'Negação invertida','presume-se','A solidariedade não se presume; resulta da lei ou da vontade das partes',
      'CC/2002, Art. 265. A solidariedade não se presume; resulta da lei ou da vontade das partes.',
      'Artigo campeão de prova em Direito Civil: a solidariedade JAMAIS se presume!',U.cc),

    q('b7-86a','dia-086',7,'CC/2002','Art. 361 e Art. 369',
      'Não havendo ânimo de novar, expresso ou tácito mas inequívoco, a segunda obrigação confirma simplesmente a primeira; e a compensação efetua-se entre dívidas líquidas, vencidas e de coisas fungíveis.',
      true,'Literalidade correta','','ânimo de novar [...] dívidas líquidas, vencidas e de coisas fungíveis',
      'CC/2002, Art. 361. Não havendo ânimo de novar, expresso ou tácito mas inequívoco, a segunda obrigação confirma simplesmente a primeira. Art. 369. A compensação efetua-se entre dívidas líquidas, vencidas e de coisas fungíveis.',
      'Novação exige animus novandi inequívoco (não se presume!). Compensação exige dívidas líquidas, vencidas e fungíveis entre si.',U.cc),

    q('b7-87a','dia-087',7,'CC/2002','Art. 412',
      'O valor da cominação imposta na cláusula penal não pode exceder o da obrigação principal.',
      true,'Literalidade correta','','não pode exceder o da obrigação principal',
      'CC/2002, Art. 412. O valor da cominação imposta na cláusula penal não pode exceder o da obrigação principal.',
      'Além disso, a penalidade deve ser reduzida equitativamente pelo juiz se a obrigação principal tiver sido cumprida em parte ou for manifestamente excessiva (Art. 413).',U.cc),

    q('b7-88a','dia-088',7,'CC/2002','Art. 445, caput',
      'O adquirente decai do direito de obter a redibição ou abatimento no preço por vício redibitório no prazo de trinta dias se a coisa for móvel, e de um ano se for imóvel, contado da entrega efetiva.',
      true,'Literalidade correta','','trinta dias (móvel) e um ano (imóvel)',
      'CC/2002, Art. 445. O adquirente decai do direito de obter a redibição ou abatimento no preço no prazo de trinta dias se a coisa for móvel, e de um ano se for imóvel, contado da entrega efetiva; se já estava na posse, o prazo conta-se da alienação, reduzido à metade.',
      'Atenção à parte final: se já estava na posse, o prazo reduz-se à METADE (15 dias móvel / 6 meses imóvel)!',U.cc),

    q('b7-89a','dia-089',7,'CC/2002','Art. 496',
      'É anulável a venda de ascendente a descendente, salvo se os outros descendentes e o cônjuge do alienante expressamente houverem consentido, dispensado o consentimento do cônjuge se o regime de bens for o da separação obrigatória.',
      true,'Literalidade correta','','É anulável [...] dispensado o consentimento do cônjuge na separação obrigatória',
      'CC/2002, Art. 496. É anulável a venda de ascendente a descendente, salvo se os outros descendentes e o cônjuge do alienante expressamente houverem consentido. Parágrafo único. Em ambos os casos, dispensa-se o consentimento do cônjuge se o regime de bens for o da separação obrigatória.',
      'Pegadinha clássica: venda de ascendente a descendente sem consentimento é ANULÁVEL (prazo decadencial de 2 anos, Art. 179), não nula!',U.cc),

    q('b7-90a','dia-090',7,'CC/2002','Art. 618, caput',
      'Nos contratos de empreitada de edifícios ou outras construções consideráveis, o empreiteiro de materiais e execução responderá, durante o prazo irredutível de cinco anos, pela solidez e segurança do trabalho.',
      true,'Literalidade correta','','prazo irredutível de cinco anos',
      'CC/2002, Art. 618. Nos contratos de empreitada de edifícios ou outras construções consideráveis, o empreiteiro de materiais e execução responderá, durante o prazo irredutível de cinco anos, pela solidez e segurança do trabalho, assim em razão dos materiais, como do solo.',
      'Prazo de garantia legal = 5 anos; prazo decadencial para propor a ação após o aparecimento do vício = 180 dias (parágrafo único)!',U.cc),

    q('b7-91a','dia-091',7,'CC/2002','Art. 819 e Art. 827',
      'A fiança dar-se-á por escrito, não admite interpretação extensiva, e o fiador demandado pelo pagamento da dívida tem direito a exigir, até a contestação da lide, que sejam primeiro executados os bens do devedor.',
      true,'Literalidade correta','','por escrito, não admite interpretação extensiva [...] até a contestação',
      'CC/2002, Art. 819. A fiança dar-se-á por escrito, e não admite interpretação extensiva. Art. 827. O fiador demandado pelo pagamento da dívida tem direito a exigir, até a contestação da lide, que sejam primeiro executados os bens do devedor.',
      'Benefício de ordem do fiador deve ser alegado até a CONTESTAÇÃO (indicando bens livres e desembargados no mesmo município).',U.cc),

    q('b7-92a','dia-092',7,'CC/2002','Art. 932, III e Art. 933',
      'O empregador ou comitente responde objetivamente, independentemente de culpa de sua parte, pelos atos praticados por seus empregados, serviçais e prepostos, no exercício do trabalho que lhes competir, ou em razão dele.',
      true,'Literalidade correta','','independentemente de culpa de sua parte',
      'CC/2002, Art. 932. São também responsáveis pela reparação civil: [...] III - o empregador ou comitente, por seus empregados, serviçais e prepostos, no exercício do trabalho que lhes competir, ou em razão dele. Art. 933. As pessoas indicadas nos incisos I a V do artigo antecedente, ainda que não haja culpa de sua parte, responderão pelos atos praticados pelos terceiros ali referidos.',
      'Responsabilidade do empregador por ato do empregado = OBJETIVA (Art. 933 c/c Art. 932, III)!',U.cc),

    q('b7-93a','dia-093',7,'CC/2002','Art. 1.240 e Art. 1.245',
      'Transfere-se entre vivos a propriedade de bens imóveis mediante o registro do título translativo no Registro de Imóveis; e adquire o domínio por usucapião especial urbana quem possuir como sua área urbana de até 250 m² por cinco anos ininterruptos para sua moradia, sem ser proprietário de outro imóvel.',
      true,'Literalidade correta','','registro do título [...] até 250 m² por cinco anos',
      'CC/2002, Art. 1.245. Transfere-se entre vivos a propriedade mediante o registro do título translativo no Registro de Imóveis. Art. 1.240. Aquele que possuir, como sua, área urbana de até duzentos e cinqüenta metros quadrados, por cinco anos ininterruptamente e sem oposição, utilizando-a para sua moradia ou de sua família, adquirir-lhe-á o domínio, desde que não seja proprietário de outro imóvel urbano ou rural.',
      'Usucapião: Extraordinária = 15a (ou 10a moradia/obras) | Ordinária = 10a (ou 5a) | Especial urbana/rural = 5 anos!',U.cc),

    q('b7-94a','dia-094',7,'CC/2002','Art. 1.336, § 1º',
      'O condômino que não pagar a sua contribuição condominial ficará sujeito aos juros moratórios convencionados ou, não sendo previstos, os de um por cento ao mês e multa de até dois por cento sobre o débito.',
      true,'Literalidade correta','','multa de até dois por cento sobre o débito',
      'CC/2002, Art. 1.336, § 1º O condômino que não pagar a sua contribuição ficará sujeito aos juros moratórios convencionados ou, não sendo previstos, os de um por cento ao mês e multa de até dois por cento sobre o débito.',
      'Atenção ao limite legal da multa de atraso condominial: até 2%!',U.cc),

    q('b7-95a','dia-095',7,'CC/2002','Art. 1.393',
      'Não se pode transferir o usufruto por alienação; mas o seu exercício pode ceder-se por título gratuito ou oneroso.',
      true,'Literalidade correta','','Não se pode transferir o usufruto por alienação; mas o seu exercício pode ceder-se',
      'CC/2002, Art. 1.393. Não se pode transferir o usufruto por alienação; mas o seu exercício pode ceder-se por título gratuito ou oneroso.',
      'O direito real de usufruto é INALIENÁVEL (mas o EXERCÍCIO pode ser cedido — ex.: alugar o imóvel)!',U.cc),

    q('b7-96a','dia-096',7,'CC/2002','Art. 1.428',
      'É nula a cláusula que autoriza o credor pignoratício, anticrético ou hipotecário a ficar com o objeto da garantia, se a dívida não for paga no vencimento.',
      true,'Literalidade correta','','É nula a cláusula (pacto comissório)',
      'CC/2002, Art. 1.428. É nula a cláusula que autoriza o credor pignoratício, anticrético ou hipotecário a ficar com o objeto da garantia, se a dívida não for paga no vencimento. Parágrafo único. Após o vencimento, poderá o devedor dar a coisa em pagamento da dívida.',
      'Pacto comissório antecipado é NULO! Porém, APÓS o vencimento, admite-se a dação em pagamento (parágrafo único).',U.cc),

    /* ================= BLOCO 8 — PROCESSO CIVIL (AJAJ: Dia 097–115) ================= */
    q('b8-97a','dia-097',8,'CPC/2015','Art. 10 e Art. 15',
      'O juiz não pode decidir, em grau algum de jurisdição, com base em fundamento a respeito do qual não se tenha dado às partes oportunidade de se manifestar, ainda que se trate de matéria sobre a qual deva decidir de ofício.',
      true,'Literalidade correta','','ainda que se trate de matéria sobre a qual deva decidir de ofício',
      'CPC/2015, Art. 10. O juiz não pode decidir, em grau algum de jurisdição, com base em fundamento a respeito do qual não se tenha dado às partes oportunidade de se manifestar, ainda que se trate de matéria sobre a qual deva decidir de ofício.',
      'Princípio da vedação à decisão surpresa (contraditório substancial)!',U.cpc),

    q('b8-98a','dia-098',8,'CPC/2015','Art. 85, §§ 2º e 14',
      'No CPC/2015, os honorários advocatícios serão fixados entre o mínimo de 10% e o máximo de 20%, constituem direito do advogado com natureza alimentar e é vedada a compensação em caso de sucumbência parcial.',
      true,'Literalidade correta','','10% a 20% [...] natureza alimentar [...] vedada a compensação',
      'CPC/2015, Art. 85, § 2º Os honorários serão fixados entre o mínimo de dez e o máximo de vinte por cento... § 14. Os honorários constituem direito do advogado e têm natureza alimentar, com os mesmos privilégios dos créditos oriundos da legislação do trabalho, sendo vedada a compensação em caso de sucumbência parcial.',
      'Diferença de ouro: CPC = 10% a 20% | CLT (Art. 791-A) = 5% a 15%. Em ambos é VEDADA a compensação!',U.cpc),

    q('b8-99a','dia-099',8,'CPC/2015','Art. 180 e Art. 183',
      'O Ministério Público, a Advocacia Pública e a Defensoria Pública gozarão de prazo em dobro para todas as suas manifestações processuais, salvo quando a lei estabelecer, de forma expressa, prazo próprio.',
      true,'Literalidade correta','','prazo em dobro [...] salvo prazo próprio',
      'CPC/2015, Art. 180. O Ministério Público gozará de prazo em dobro para manifestar-se nos autos... Art. 183. A União, os Estados, o Distrito Federal, os Municípios e suas respectivas autarquias e fundações de direito público gozarão de prazo em dobro para todas as suas manifestações processuais...',
      'O CPC/2015 unificou tudo em PRAZO EM DOBRO (não existe mais prazo em quádruplo para contestar!).',U.cpc),

    q('b8-100a','dia-100',8,'CPC/2015','Art. 219, caput e parágrafo único',
      'Na contagem de prazo em dias estabelecido por lei ou pelo juiz no CPC/2015, computar-se-ão somente os dias úteis, aplicando-se esta regra somente aos prazos processuais.',
      true,'Literalidade correta','','somente os dias úteis [...] somente aos prazos processuais',
      'CPC/2015, Art. 219. Na contagem de prazo em dias, estabelecido por lei ou pelo juiz, computar-se-ão somente os dias úteis. Parágrafo único. O disposto neste artigo aplica-se somente aos prazos processuais.',
      'Prazos materiais (prescrição/decadência) continuam correndo em dias corridos!',U.cpc),

    q('b8-101a','dia-101',8,'CPC/2015','Art. 304, caput e § 5º',
      'A tutela antecipada concedida em caráter antecedente torna-se estável se da decisão que a conceder não for interposto o respectivo recurso, extinguindo-se o direito de rever, reformar ou invalidar a tutela estabilizada após dois anos.',
      true,'Literalidade correta','','torna-se estável [...] após dois anos',
      'CPC/2015, Art. 304. A tutela antecipada, concedida nos termos do art. 303, torna-se estável se da decisão que a conceder não for interposto o respectivo recurso. § 5º O direito de rever, reformar ou invalidar a tutela antecipada, previsto no § 2º deste artigo, extingue-se após 2 (dois) anos, contados da ciência da decisão que extinguiu o processo.',
      'Estabilização da tutela antecipada antecedente NÃO faz coisa julgada (§ 6º), mas só pode ser revista em 2 anos!',U.cpc),

    q('b8-102a','dia-102',8,'CPC/2015','Art. 335 e Art. 343',
      'No procedimento comum do CPC/2015, o réu poderá oferecer contestação no prazo de quinze dias e poderá propor reconvenção na própria contestação, independentemente de oferecer contestação se preferir reconvir autonomamente.',
      true,'Literalidade correta','','prazo de quinze dias [...] reconvenção na própria contestação',
      'CPC/2015, Art. 335. O réu poderá oferecer contestação, por petição, no prazo de 15 (quinze) dias... Art. 343. Na contestação, é lícito ao réu propor reconvenção... § 6º O réu pode propor reconvenção independentemente de oferecer contestação.',
      'No CPC/2015 a reconvenção é feita NA PRÓPRIA peça de contestação — e o réu pode reconvir mesmo sem contestar (§ 6º)!',U.cpc),

    q('b8-103a','dia-103',8,'CPC/2015','Art. 373, § 1º',
      'Nos casos previstos em lei ou diante de peculiaridades da causa relacionadas à impossibilidade ou à excessiva dificuldade de cumprir o encargo probatório, poderá o juiz atribuir o ônus da prova de modo diverso, mediante decisão fundamentada, dando à parte oportunidade de se desincumbir do ônus.',
      true,'Literalidade correta','','distribuição dinâmica do ônus da prova',
      'CPC/2015, Art. 373, § 1º Nos casos previstos em lei ou diante de peculiaridades da causa relacionadas à impossibilidade ou à excessiva dificuldade de cumprir o encargo nos termos do caput ou à maior facilidade de obtenção da prova do fato contrário, poderá o juiz atribuir o ônus da prova de modo diverso, desde que o faça por decisão fundamentada, caso em que deverá dar à parte a oportunidade de se desincumbir do ônus que lhe foi atribuído.',
      'A mesma lógica foi incorporada à CLT no Art. 818, § 1º pela Reforma Trabalhista!',U.cpc),

    q('b8-104a','dia-104',8,'CPC/2015','Art. 496, § 3º',
      'No CPC/2015, não se aplica a remessa necessária quando a condenação ou o proveito econômico for inferior a mil salários mínimos para a União e suas autarquias e fundações de direito público.',
      true,'Literalidade correta','','mil salários mínimos para a União',
      'CPC/2015, Art. 496, § 3º Não se aplica o disposto neste artigo quando a condenação ou o proveito econômico obtido na causa for de valor certo e líquido inferior a: I - 1.000 (mil) salários-mínimos para a União e as respectivas autarquias e fundações de direito público; II - 500 (quinhentos) salários-mínimos para os Estados, o DF e Capitais; III - 100 (cem) salários-mínimos para todos os demais Municípios.',
      'Escada da Remessa Necessária (Art. 496, § 3º — e Súmula 303 TST): 1000 SM (União) / 500 SM (Estados/DF/Capitais) / 100 SM (demais Municípios)!',U.cpc),

    q('b8-105a','dia-105',8,'CPC/2015','Art. 523, § 1º',
      'No cumprimento definitivo de sentença que reconhece obrigação de pagar quantia certa, não ocorrendo pagamento voluntário no prazo de quinze dias, o débito será acrescido de multa de 10% e de honorários de advogado de 10%.',
      true,'Literalidade correta','','prazo de quinze dias [...] multa de 10% e honorários de 10%',
      'CPC/2015, Art. 523, § 1º Não ocorrendo pagamento voluntário no prazo do caput [15 dias], o débito será acrescido de multa de dez por cento e, também, de honorários de advogado de dez por cento.',
      'Atenção para a Justiça do Trabalho: segundo o TST (IRR), o Art. 523 § 1º do CPC NÃO se aplica à execução trabalhista!',U.cpc),

    q('b8-106a','dia-106',8,'CPC/2015','Art. 674 e Art. 700',
      'Quem, não sendo parte no processo, sofrer constrição ou ameaça de constrição sobre bens que possua ou sobre os quais tenha direito incompatível com o ato constritivo, poderá requerer seu desfazimento ou inibição por meio de embargos de terceiro.',
      true,'Literalidade correta','','não sendo parte no processo [...] embargos de terceiro',
      'CPC/2015, Art. 674. Quem, não sendo parte no processo, sofrer constrição ou ameaça de constrição sobre bens que possua ou sobre os quais tenha direito incompatível com o ato constritivo, poderá requerer seu desfazimento ou sua inibição por meio de embargos de terceiro.',
      'Os embargos de terceiro podem ser opostos até 5 dias depois da adjudicação, alienação ou arrematação, mas sempre antes da assinatura da respectiva carta (Art. 675).',U.cpc),

    q('b8-107a','dia-107',8,'CPC/2015','Art. 833, IV e § 2º',
      'A impenhorabilidade de vencimentos, salários e proventos de aposentadoria prevista no CPC não se aplica à hipótese de penhora para pagamento de prestação alimentícia, nem às importâncias excedentes a cinquenta salários mínimos mensais.',
      true,'Literalidade correta','','prestação alimentícia [...] excedentes a 50 salários mínimos mensais',
      'CPC/2015, Art. 833, § 2º O disposto nos incisos IV e X do caput não se aplica à hipótese de penhora para pagamento de prestação alimentícia, independentemente de sua origem, bem como às importâncias excedentes a 50 (cinquenta) salários-mínimos mensais...',
      'Exceções literais à impenhorabilidade salarial no CPC: prestação alimentícia (qualquer origem) + valores acima de 50 SM mensais!',U.cpc),

    q('b8-108a','dia-108',8,'CPC/2015','Art. 915 e Art. 916',
      'Os embargos à execução no CPC serão oferecidos no prazo de quinze dias, independentemente de penhora, depósito ou caução.',
      true,'Literalidade correta','','prazo de quinze dias, independentemente de penhora, depósito ou caução',
      'CPC/2015, Art. 914. O executado, independentemente de penhora, depósito ou caução, poderá se opor à execução por meio de embargos. Art. 915. Os embargos serão oferecidos no prazo de 15 (quinze) dias...',
      'Compare com a CLT! No CPC: 15 dias e INDEPENDE de garantia do juízo. Na CLT (Art. 884): 5 dias e EXIGE garantia do juízo!',U.cpc),

    q('b8-109a','dia-109',8,'CPC/2015','Art. 975, caput',
      'O direito à rescisão de decisão de mérito transitada em julgado extingue-se em dois anos contados do trânsito em julgado da última decisão proferida no processo.',
      true,'Literalidade correta','','dois anos contados do trânsito em julgado da última decisão',
      'CPC/2015, Art. 975. O direito à rescisão se extingue em 2 (dois) anos contados do trânsito em julgado da última decisão proferida no processo.',
      'Prazo decadencial de 2 anos para Ação Rescisória (também aplicável na Justiça do Trabalho — Art. 836 CLT e Súmula 100 TST!).',U.cpc),

    q('b8-110a','dia-110',8,'CPC/2015','Art. 1.003, § 5º',
      'No CPC/2015, excetuados os embargos de declaração, o prazo para interpor os recursos e para responder-lhes é de quinze dias.',
      true,'Literalidade correta','','excetuados os embargos de declaração [...] quinze dias',
      'CPC/2015, Art. 1.003, § 5º Excetuados os embargos de declaração, o prazo para interpor os recursos e para responder-lhes é de 15 (quinze) dias.',
      'CPC unificou todos os recursos em 15 dias úteis (ED = 5 dias úteis). CLT = 8 dias úteis (ED = 5 dias úteis)!',U.cpc),

    q('b8-111a','dia-111',8,'CPC/2015','Art. 1.035, § 1º e § 3º',
      'Para efeito de repercussão geral no Recurso Extraordinário, será considerada a existência ou não de questões relevantes do ponto de vista econômico, político, social ou jurídico que ultrapassem os interesses subjetivos do processo.',
      true,'Literalidade correta','','econômico, político, social ou jurídico que ultrapassem os interesses subjetivos',
      'CPC/2015, Art. 1.035, § 1º Para efeito de repercussão geral, será considerada a existência ou não de questões relevantes do ponto de vista econômico, político, social ou jurídico que ultrapassem os interesses subjetivos do processo.',
      'Repercussão geral só é recusada pelo voto de 2/3 dos membros do STF (CF Art. 102, § 3º)!',U.cpc),

    q('b8-112a','dia-112',8,'Leis 8.009/90 e 12.016/09','Art. 3º, VII (8.009) e Art. 23 (12.016)',
      'A impenhorabilidade do bem de família não é oponível por obrigação decorrente de fiança concedida em contrato de locação; e o direito de requerer mandado de segurança extinguir-se-á decorridos cento e vinte dias da ciência do ato impugnado.',
      true,'Literalidade correta','','fiança em contrato de locação [...] 120 dias (MS)',
      'Lei 8.009/90, Art. 3º A impenhorabilidade é oponível em qualquer processo [...] salvo se movido: [...] VII - por obrigação decorrente de fiança concedida em contrato de locação. Lei 12.016/09, Art. 23. O direito de requerer mandado de segurança extinguir-se-á decorridos 120 (cento e vinte) dias, contados da ciência, pelo interessado, do ato impugnado.',
      'Dois campeões da FCC: fiador de locação responde com seu bem de família (inclusive comercial — Tema 1127 STF!) e prazo decadencial do MS = 120 DIAS!',U.bemFam),

    q('b8-113a','dia-113',8,'Lei 7.347/85 (ACP)','Art. 5º e Art. 8º, § 1º',
      'O Ministério Público tem legitimidade para instaurar inquérito civil e propor ação civil pública, sendo que a associação precisa estar constituída há pelo menos um ano e incluir entre suas finalidades institucionais a proteção do bem jurídico tutelado.',
      true,'Literalidade correta','','Ministério Público [...] inquérito civil [...] associação constituída há pelo menos 1 ano',
      'Lei 7.347/85, Art. 5º, V - a associação que, concomitantemente: a) esteja constituída há pelo menos 1 (um) ano nos termos da lei civil; b) inclua, entre suas finalidades institucionais, a proteção ao patrimônio público e social, ao meio ambiente... Art. 8º, § 1º O Ministério Público poderá instaurar, sob sua presidência, inquérito civil...',
      'O requisito da pré-constituição de 1 ano da associação PODE ser dispensado pelo juiz quando haja manifesto interesse social (§ 4º)! E o inquérito civil é EXCLUSIVO do MP.',U.acp),

    q('b8-114a','dia-114',8,'Lei 9.099/95','Art. 3º, I e Art. 9º',
      'Nos Juizados Especiais Cíveis, é facultativa a assistência por advogado nas causas de valor até vinte salários mínimos, sendo a competência para causas de menor complexidade limitada a quarenta salários mínimos.',
      true,'Literalidade correta','','até 20 SM sem advogado [...] competência até 40 SM',
      'Lei 9.099/95, Art. 3º O Juizado Especial Cível tem competência para conciliação, processo e julgamento das causas cíveis de menor complexidade, assim consideradas: I - as causas cujo valor não exceda a quarenta vezes o salário mínimo... Art. 9º Nas causas de valor até vinte salários mínimos, as partes comparecerão pessoalmente, podendo ser assistidas por advogado; nas de valor superior, a assistência é obrigatória.',
      'Prazo do recurso inominado nos Juizados Especiais = 10 DIAS (Art. 42), exigindo-se advogado em qualquer valor para recorrer!',U.jec),

    q('b8-115a','dia-115',8,'Lei 13.140/15','Art. 2º, § 2º',
      'Na Lei de Mediação, ninguém será obrigado a permanecer em procedimento de mediação.',
      true,'Literalidade correta','','ninguém será obrigado a permanecer em procedimento de mediação',
      'Lei 13.140/15, Art. 2º, § 2º Ninguém será obrigado a permanecer em procedimento de mediação.',
      'Princípio da autonomia da vontade das partes (voluntariedade) + confidencialidade (Art. 30)!',U.med),

    /* ================= BLOCO 9 — PREVIDENCIÁRIO (AJAJ: Dia 116–120) ================= */
    q('b9-116a','dia-116',9,'CF/88 + EC 103/19','Art. 40, § 1º, II e III',
      'No RPPS da União, o servidor público será aposentado compulsoriamente, com proventos proporcionais ao tempo de contribuição, aos setenta e cinco anos de idade, na forma de lei complementar.',
      true,'Literalidade correta','','compulsoriamente [...] aos setenta e cinco anos',
      'CF/88, Art. 40, § 1º O servidor abrangido por regime próprio de previdência social será aposentado: [...] II - compulsoriamente, com proventos proporcionais ao tempo de contribuição, aos 70 (setenta) anos de idade, ou aos 75 (setenta e cinco) anos de idade, na forma de lei complementar [LC 152/2015]. III - no âmbito da União, aos 62 (sessenta e dois) anos de idade, se mulher, e aos 65 (sessenta e cinco) anos de idade, se homem...',
      'Aposentadoria compulsória = 75 anos (LC 152/2015). Voluntária no RPPS da União = 62 (M) / 65 (H) + tempo mínimo de contribuição (EC 103/2019).',U.ec103),

    q('b9-117a','dia-117',9,'Lei 8.112/90 (Título VI)','Art. 185 e Art. 207',
      'No Plano de Seguridade Social do Servidor (Título VI da Lei nº 8.112/90), a licença à gestante será concedida por cento e vinte dias consecutivos, sem prejuízo da remuneração.',
      true,'Literalidade correta','','cento e vinte dias consecutivos, sem prejuízo da remuneração',
      'Lei 8.112/90, Art. 207. Será concedida licença à servidora gestante por 120 (cento e vinte) dias consecutivos, sem prejuízo da remuneração.',
      'No serviço público federal, o Decreto 6.690/2008 permite a prorrogação por mais 60 dias (total 180 dias).',U.l8112),

    q('b9-118a','dia-118',9,'Lei 12.618/12 (RPC)','Art. 1º, § 2º e Art. 16, § 3º',
      'No Regime de Previdência Complementar dos servidores públicos federais (Funpresp), a contribuição da União como patrocinadora não poderá exceder a do servidor e estará limitada a 8,5% sobre a parcela de remuneração que exceder o limite máximo do RGPS.',
      true,'Literalidade correta','','limitada a 8,5% sobre a parcela excedente ao teto do RGPS',
      'Lei 12.618/12, Art. 16, § 3º A alíquota da contribuição do patrocinador será igual à do participante, observado o disposto no regulamento do plano de benefícios, e não poderá exceder o percentual de 8,5% (oito inteiros e cinco décimos por cento).',
      'A inscrição na Funpresp é AUTOMÁTICA para quem entra com remuneração acima do teto do RGPS, assegurado o direito de requerer o cancelamento em até 90 dias (Art. 1º, §§ 2º–3º)!',U.rpc),

    q('b9-119a','dia-119',9,'Lei 8.212/91','Art. 12 e Art. 14',
      'Na Lei nº 8.212/1991, é segurado facultativo o maior de quatorze anos de idade que se filiar ao RGPS, mediante contribuição, desde que não incluído nas hipóteses de segurado obrigatório.',
      true,'Literalidade correta','','maior de quatorze anos [...] não incluído como obrigatório',
      'Lei 8.212/91, Art. 14. É segurado facultativo o maior de 14 (quatorze) anos de idade que se filiar ao Regime Geral de Previdência Social, mediante contribuição, na forma do art. 21, desde que não incluído nas disposições do art. 12.',
      'Atenção: embora a idade mínima para trabalho comum seja 16 anos, a filiação como segurado FACULTATIVO é admitida a partir de 14 anos!',U.l8212),

    q('b9-120a','dia-120',9,'Lei 8.213/91','Art. 16, §§ 1º e 4º',
      'Na Lei nº 8.213/1991, a existência de dependente de qualquer das classes exclui do direito às prestações os das classes seguintes, sendo presumida a dependência econômica dos dependentes de 1ª classe (cônjuge, companheiro e filho menor de 21 anos ou inválido/PcD).',
      true,'Literalidade correta','','exclui os das classes seguintes [...] presumida para 1ª classe',
      'Lei 8.213/91, Art. 16, § 1º A existência de dependente de qualquer das classes deste artigo exclui do direito às prestações os das classes seguintes. § 4º A dependência econômica das pessoas indicadas no inciso I é presumida e a das demais deve ser comprovada.',
      'Classes do Art. 16: 1ª (cônjuge/companheiro/filho — dependência PRESUMIDA) > 2ª (pais — comprovar) > 3ª (irmãos — comprovar).',U.l8213),

    /* ================= BLOCO 10 — SÚMULAS, OJs E JURISPRUDÊNCIA (Meta J01–J20) ================= */
    q('b10-j01a','meta-j01',10,'STF (SV)','Súmula Vinculante 5 e 13',
      'A falta de defesa técnica por advogado no processo administrativo disciplinar não ofende a Constituição (SV 5), e a nomeação de parente até o terceiro grau para cargo em comissão viola a Constituição (SV 13).',
      true,'Literalidade correta','','não ofende a Constituição (SV 5) [...] até o terceiro grau (SV 13)',
      'SV 5: A falta de defesa técnica por advogado no processo administrativo disciplinar não ofende a Constituição. SV 13: A nomeação de cônjuge, companheiro ou parente em linha reta, colateral ou por afinidade, até o terceiro grau, inclusive, da autoridade nomeante [...] para cargo em comissão ou de confiança ou função gratificada [...] viola a Constituição Federal.',
      'SV 5 + SV 10 (reserva de plenário) + SV 13 (nepotismo) são o top 3 da FCC na Meta J01!',U.stfSv,'Súmula Vinculante STF'),

    q('b10-j02a','meta-j02',10,'STF (SV)','Súmula Vinculante 21, 22 e 23',
      'É inconstitucional a exigência de depósito ou arrolamento prévios de dinheiro ou bens para admissibilidade de recurso administrativo (SV 21), e compete à Justiça do Trabalho julgar ações de indenização por acidente de trabalho (SV 22) e ações possessórias decorrentes de greve privada (SV 23).',
      true,'Literalidade correta','','inconstitucional depósito prévio (SV 21) [...] Justiça do Trabalho (SV 22 e 23)',
      'SV 21: É inconstitucional a exigência de depósito ou arrolamento prévios de dinheiro ou bens para admissibilidade de recurso administrativo. SV 22: A Justiça do Trabalho é competente para processar e julgar as ações de indenização por danos morais e patrimoniais decorrentes de acidente de trabalho propostas por empregado contra empregador. SV 23: A Justiça do Trabalho é competente para processar e julgar ação possessória ajuizada em decorrência do exercício do direito de greve pelos trabalhadores da iniciativa privada.',
      'Trinca obrigatória para TRT: SV 21 + SV 22 + SV 23!',U.stfSv,'Súmula Vinculante STF'),

    q('b10-j03a','meta-j03',10,'STF (SV)','Súmula Vinculante 44 e 53',
      'Só por lei se pode sujeitar a exame psicotécnico a habilitação de candidato a cargo público (SV 44), e a competência da Justiça do Trabalho alcança a execução de ofício das contribuições previdenciárias relativas ao objeto da condenação ou acordo homologado (SV 53).',
      true,'Literalidade correta','','Só por lei (SV 44) [...] relativas ao objeto da condenação ou acordo (SV 53)',
      'SV 44: Só por lei se pode sujeitar a exame psicotécnico a habilitação de candidato a cargo público. SV 53: A competência da Justiça do Trabalho prevista no art. 114, VIII, da Constituição Federal alcança a execução de ofício das contribuições previdenciárias relativas ao objeto da condenação constante das sentenças que proferir e acordos por ela homologados.',
      'Edital sozinho NÃO pode exigir psicotécnico — precisa de previsão em LEI (SV 44)!',U.stfSv,'Súmula Vinculante STF'),

    q('b10-j04a','meta-j04',10,'TST','Súmula 331, V e Súmula 363',
      'A contratação de servidor público, após a CF/88, sem prévia aprovação em concurso público, encontra óbice no art. 37, II, conferindo-lhe direito somente ao pagamento da contraprestação pactuada pelas horas trabalhadas e dos valores referentes aos depósitos do FGTS.',
      true,'Literalidade correta','','horas trabalhadas e depósitos do FGTS (Súmula 363)',
      'Súmula nº 363 do TST — A contratação de servidor público, após a CF/1988, sem prévia aprovação em concurso público, encontra óbice no respectivo art. 37, II e § 2º, somente lhe conferindo direito ao pagamento da contraprestação pactuada, em relação ao número de horas trabalhadas, respeitado o valor da hora do salário mínimo, e dos valores referentes aos depósitos do FGTS.',
      'Contrato nulo com a Administração Pública (Súmula 363 TST) = APENAS saldo de salário + FGTS (sem multa de 40%, sem férias, sem 13º, sem aviso prévio)!',U.tstSum,'Súmula TST'),

    q('b10-j05a','meta-j05',10,'TST','Súmula 338, I e Súmula 366',
      'É ônus do empregador que conta com mais de vinte empregados (confronto com art. 74, § 2º CLT) o registro da jornada de trabalho; e ultrapassado o limite de 10 minutos diários de variação de ponto, será considerada como extra a totalidade do tempo excedente (Súmula 366).',
      true,'Literalidade correta (confronto pós-Lei 13.874/19)','','mais de 20 empregados (Art. 74 § 2º CLT) [...] totalidade do tempo (Súmula 366)',
      'Súmula 338, I TST (confrontar com Art. 74, § 2º CLT — Lei da Liberdade Econômica elevou de 10 para MAIS DE 20 trabalhadores) + Súmula 366 TST: ultrapassado o limite de 10 minutos diários, considera-se extra a totalidade do tempo que exceder a jornada normal.',
      'Atenção à marcação † do seu plano! A Súmula 338 falava em 10 empregados, mas o Art. 74, § 2º da CLT hoje exige ponto para estabelecimentos com MAIS DE 20 trabalhadores!',U.tstSum,'Súmula TST'),

    q('b10-j06a','meta-j06',10,'TST / STF','Súmula 450 TST × ADPF 501',
      'O STF, no julgamento da ADPF 501, declarou inconstitucional a Súmula nº 450 do TST, que determinava o pagamento em dobro da remuneração de férias quando pagas fora do prazo do art. 145 da CLT mesmo usufruídas na época própria.',
      true,'Jurisprudência vinculante STF (ADPF 501)','','declarou inconstitucional a Súmula 450 do TST',
      'ADPF 501 (STF) — Declarou inconstitucional a Súmula nº 450 do TST, por violação aos princípios da legalidade e separação dos poderes (a dobra do art. 137 da CLT aplica-se apenas à concessão intempestiva das férias, não ao mero atraso no pagamento do art. 145).',
      'Confronto † clássico da FCC! Férias gozadas no prazo, mas pagas com atraso = NÃO gera mais dobra (ADPF 501 derrubou a Súmula 450)!',U.stfJur,'STF Repercussão/ADPF'),

    q('b10-j07a','meta-j07',10,'TST','Súmula 244, I e Súmula 443',
      'O desconhecimento do estado gravídico pelo empregador não afasta o direito à indenização da estabilidade gestante (Súmula 244, I), e presume-se discriminatória a despedida de empregado portador de HIV ou doença grave que suscite estigma ou preconceito (Súmula 443).',
      true,'Literalidade correta','','não afasta (Súmula 244) [...] presume-se discriminatória (Súmula 443)',
      'Súmula 244, I TST: O desconhecimento do estado gravídico pelo empregador não afasta o direito ao pagamento da indenização decorrente da estabilidade. Súmula 443 TST: Presume-se discriminatória a despedida de empregado portador do vírus HIV ou de outra doença grave que suscite estigma ou preconceito.',
      'Súmula 378, II TST (também da Meta J07): exige afastamento > 15 dias + auxílio-doença acidentário, SALVO se constatada após a despedida doença profissional que guarde relação de causalidade com o contrato!',U.tstSum,'Súmula TST'),

    q('b10-j08a','meta-j08',10,'TST','Súmula 276 e Súmula 32',
      'O direito ao aviso prévio é irrenunciável pelo empregado, de modo que o pedido de dispensa de cumprimento não exime o empregador de pagar o respectivo valor, salvo comprovação de haver o prestador dos serviços obtido novo emprego.',
      true,'Literalidade correta','','salvo comprovação de haver obtido novo emprego',
      'Súmula nº 276 do TST — O direito ao aviso prévio é irrenunciável pelo empregado. O pedido de dispensa de cumprimento não exime o empregador de pagar o respectivo valor, salvo comprovação de haver o prestador dos serviços obtido novo emprego.',
      'Súmula 32 TST: presume-se o abandono de emprego se o trabalhador não retornar ao serviço no prazo de 30 dias após a cessação do benefício previdenciário.',U.tstSum,'Súmula TST'),

    q('b10-j09a','meta-j09',10,'TST','OJ 394 SDI-1 (Atualizada 2023) e ADPF 323',
      'Conforme a nova redação da OJ 394 da SDI-1 do TST, a majoração do RSR pela integração das horas extras habituais repercute em férias, 13º salário, aviso prévio e FGTS (sem bis in idem) para horas extras trabalhadas a partir de 20/03/2023.',
      true,'Jurisprudência atualizada (IRR Tema 9)','','repercute [...] a partir de 20/03/2023',
      'OJ 394 da SBDI-1 do TST (Nova redação — 2023): I. A majoração do valor do repouso semanal remunerado decorrente da integração das horas extras habituais deve repercutir no cálculo [...] das férias, da gratificação natalina, do aviso prévio e do FGTS, não se cogitando de bis in idem. II. Aplica-se às horas extras trabalhadas a partir de 20/03/2023.',
      'Atenção também à Súmula 277† nesta Meta J09: o STF na ADPF 323 declarou inconstitucional a ultratividade das normas coletivas!',U.tstSum,'OJ TST'),

    q('b10-j10a','meta-j10',10,'TST','Súmula 425',
      'O jus postulandi das partes, estabelecido no art. 791 da CLT, limita-se às Varas do Trabalho e aos Tribunais Regionais do Trabalho, não alcançando a ação rescisória, a ação cautelar, o mandado de segurança e os recursos de competência do TST.',
      true,'Literalidade correta','','limita-se às Varas e TRTs; não alcança AR, cautelar, MS e recursos ao TST',
      'Súmula nº 425 do TST — O jus postulandi das partes, estabelecido no art. 791 da CLT, limita-se às Varas do Trabalho e aos Tribunais Regionais do Trabalho, não alcançando a ação rescisória, a ação cautelar, o mandado de segurança e os recursos de competência do Tribunal Superior do Trabalho.',
      'Campeã absoluta em concursos de TRT! Lembre-se ainda da exceção legal pós-Reforma: acordo extrajudicial (Art. 855-B) também NÃO admite jus postulandi!',U.tstSum,'Súmula TST'),

    q('b10-j11a','meta-j11',10,'TST','Súmula 16 e Súmula 214',
      'Presume-se recebida a notificação quarenta e oito horas depois de sua postagem, sendo ônus de prova do destinatário o seu não recebimento (Súmula 16); e na Justiça do Trabalho, as decisões interlocutórias não ensejam recurso imediato, salvo exceções como decisão de TRT contrária a Súmula ou OJ do TST (Súmula 214).',
      true,'Literalidade correta','','48 horas (ônus do destinatário) [...] interlocutórias irrecorríveis de imediato (salvo exceções)',
      'Súmula 16 TST: Presume-se recebida a notificação 48 (quarenta e oito) horas depois de sua postagem. O seu não-recebimento ou a entrega após o decurso desse prazo constitui ônus de prova do destinatário. Súmula 214 TST: Na Justiça do Trabalho, nos termos do art. 893, § 1º, da CLT, as decisões interlocutórias não ensejam recurso imediato, salvo nas hipóteses de decisão: a) de TRT contrária à Súmula ou OJ do TST; b) suscetível de impugnação mediante recurso para o mesmo Tribunal; c) que acolhe exceção de incompetência territorial com remessa dos autos para TRT distinto.',
      'Súmula 357 TST (também da Meta J11): NÃO torna suspeita a testemunha o simples fato de estar litigando ou de ter litigado contra o mesmo empregador!',U.tstSum,'Súmula TST'),

    q('b10-j12a','meta-j12',10,'TST','Súmula 126 e Súmula 422, I',
      'É incabível o recurso de revista ou de embargos para reexame de fatos e provas (Súmula 126), e não se conhece de recurso para o TST se as razões do recorrente não impugnam os fundamentos da decisão recorrida (Súmula 422, I — dialeticidade).',
      true,'Literalidade correta','','incabível para reexame de fatos e provas [...] dialeticidade',
      'Súmula 126 TST: Incabível o recurso de revista ou de embargos (arts. 896 e 894, "b", da CLT) para reexame de fatos e provas. Súmula 422, I TST: Não se conhece de recurso para o Tribunal Superior do Trabalho se as razões do recorrente não impugnam os fundamentos da decisão recorrida, nos termos em que proferida.',
      'Súmula 422, III: a dialeticidade NÃO impede o conhecimento de recurso ordinário ao TRT quando há simples impugnação específica parcial (salvo motivação inteiramente dissociada).',U.tstSum,'Súmula TST'),

    q('b10-j13a','meta-j13',10,'TST','Súmula 218 e Súmula 266',
      'É incabível recurso de revista interposto de acórdão regional prolatado em agravo de instrumento (Súmula 218), e a admissibilidade do recurso de revista contra acórdão proferido em agravo de petição, na liquidação ou execução, depende de demonstração inequívoca de violência direta à Constituição Federal (Súmula 266).',
      true,'Literalidade correta','','incabível RR contra acórdão em AI (Súmula 218) [...] violência direta à CF na execução (Súmula 266)',
      'Súmula 218 TST: É incabível recurso de revista interposto de acórdão regional prolatado em agravo de instrumento. Súmula 266 TST: A admissibilidade do recurso de revista interposto de acórdão proferido em agravo de petição, na liquidação de sentença ou em processo incidente na execução, inclusive os embargos de terceiro, depende de demonstração inequívoca de violência direta à Constituição Federal.',
      'Na fase de execução (Art. 896, § 2º CLT + Súmula 266): RR só por ofensa DIRETA à CF (exceção do § 10: execução fiscal e CNDT)!',U.tstSum,'Súmula TST'),

    q('b10-j14a','meta-j14',10,'TST / TRT-23','IN 41/2018 TST e Precedentes TRT-23',
      'Segundo a Instrução Normativa nº 41/2018 do TST, a aplicação das normas processuais previstas na Reforma Trabalhista (Lei nº 13.467/2017) é imediata, sem atingir situações iniciadas ou consolidadas na vigência da lei revogada.',
      true,'Literalidade correta','','aplicação imediata, sem atingir situações iniciadas ou consolidadas',
      'IN TST nº 41/2018, Art. 1º A aplicação das normas processuais previstas na CLT, alteradas pela Lei nº 13.467/2017, com eficácia a partir de 11 de novembro de 2017, é imediata, sem atingir, no entanto, situações iniciadas ou consolidadas na vigência da lei revogada.',
      'Consulte também as Súmulas e Teses Prevalecentes locais no portal do TRT-23 pelo link oficial abaixo!',U.trt23,'TST / TRT-23'),

    q('b10-j15a','meta-j15',10,'STF (RG)','Tema 725 e Tema 1.046 STF',
      'O STF firmou tese de repercussão geral reconhecendo ser lícita a terceirização de atividade-fim ou atividade-meio (Tema 725) e serem constitucionais acordos e convenções coletivos que limitem ou afastem direitos trabalhistas, desde que respeitados os direitos absolutamente indisponíveis (Tema 1.046).',
      true,'Repercussão Geral STF','','lícita terceirização atividade-fim (Tema 725) [...] respeitados direitos absolutamente indisponíveis (Tema 1.046)',
      'STF — Tema 725: É lícita a terceirização ou qualquer outra forma de divisão do trabalho entre pessoas jurídicas distintas, independentemente do objeto social das empresas envolvidas, mantida a responsabilidade subsidiária da empresa contratante. Tema 1.046: São constitucionais os acordos e as convenções coletivos que, ao considerarem a adequação setorial negociada, pactuam limitações ou afastamentos de direitos trabalhistas, independentemente da explicitação especificada de vantagens compensatórias, desde que respeitados os direitos absolutamente indisponíveis.',
      'Na Meta J15, confira também o Tema 1.118 STF (ônus da prova na terceirização de ente público) e Tema 935 (contribuição assistencial com direito de oposição)!',U.stfJur,'STF Repercussão Geral'),

    q('b10-j16a','meta-j16',10,'STF (RG)','Tema 608 (FGTS) e Tema 1.022 (Estatais)',
      'O STF definiu que o prazo prescricional aplicável à cobrança de valores não depositados no FGTS é quinquenal (Tema 608) e que as empresas públicas e sociedades de economia mista têm o dever jurídico de motivar, em ato formal, a demissão de seus empregados concursados (Tema 1.022).',
      true,'Repercussão Geral STF','','prazo quinquenal (Tema 608) [...] dever de motivar demissão em ato formal (Tema 1.022)',
      'STF — Tema 608 (ARE 709.212): Prazo prescricional de 5 anos para FGTS (observada modulação). Tema 1.022 (RE 688.267, 2024): As empresas públicas e as sociedades de economia mista, sejam elas prestadoras de serviço público ou exploradoras de atividade econômica, ainda que em regime concorrencial, têm o dever jurídico de motivar, em ato formal, a demissão de seus empregados concursados, não se exigindo processo administrativo.',
      'ATENÇÃO AO TEMA 1.022 (2024)! Superou a OJ 247, I do TST: estatais precisam MOTIVAR em ato formal a dispensa (sem precisar de PAD complexo)!',U.stfJur,'STF Repercussão Geral'),

    q('b10-j17a','meta-j17',10,'STF (RG)','Tema 1.199 STF (Nova LIA — Lei 14.230/21)',
      'No Tema 1.199, o STF decidiu que a revogação da modalidade culposa de improbidade administrativa aplica-se aos processos em curso sem trânsito em julgado, enquanto o novo regime prescricional da Lei nº 14.230/2021 é irretroativo.',
      true,'Repercussão Geral STF','','culposa retroage sem trânsito em julgado; novo regime prescricional é irretroativo',
      'STF — Tema 1.199: 1) É necessária a comprovação de responsabilidade subjetiva para a tipificação dos atos de improbidade administrativa, exigindo-se o dolo; 2) A norma benéfica da Lei 14.230/2021 — revogação da modalidade culposa — é irretroativa em relação à coisa julgada, mas aplica-se aos atos culposos em processos sem trânsito em julgado; 4) O novo regime prescricional é IRRETROATIVO, aplicando-se os novos marcos a partir da publicação da lei.',
      'Tema 1.199 é recordista de questões recentes em Direito Administrativo da FCC!',U.stfJur,'STF Informativos'),

    q('b10-j18a','meta-j18',10,'STF / STJ','Súmula 473 STF e Súmulas 591, 592 e 611 STJ',
      'A Administração pode anular seus próprios atos quando eivados de vícios que os tornam ilegais, ou revogá-los por conveniência ou oportunidade (Súmula 473 STF); e o excesso de prazo para conclusão do PAD só causa nulidade se houver demonstração de prejuízo à defesa (Súmula 592 STJ).',
      true,'Literalidade correta','','anular por ilegalidade / revogar por conveniência (473 STF) [...] excesso de prazo só anula com prejuízo (592 STJ)',
      'Súmula 473 STF: A administração pode anular seus próprios atos, quando eivados de vícios que os tornam ilegais, porque deles não se originam direitos; ou revogá-los, por motivo de conveniência ou oportunidade, respeitados os direitos adquiridos, e ressalvada, em todos os casos, a apreciação judicial. Súmula 592 STJ: O excesso de prazo para a conclusão do processo administrativo disciplinar só causa nulidade se houver demonstração de prejuízo à defesa.',
      'Lembre-se também das Súmulas 591 (prova emprestada lícita no PAD com contraditório) e 611 STJ (denúncia anônima permite PAD após investigação preliminar)!',U.stjSum,'Súmula STJ / STF'),

    q('b10-j19a','meta-j19',10,'STJ','Súmulas 37, 227, 364 e 385 STJ',
      'São cumuláveis as indenizações por dano material e dano moral oriundos do mesmo fato (Súmula 37), a pessoa jurídica pode sofrer dano moral (Súmula 227) e o conceito de impenhorabilidade de bem de família abrange também o imóvel pertencente a pessoas solteiras, separadas e viúvas (Súmula 364).',
      true,'Literalidade correta','','cumuláveis (37) [...] PJ sofre dano moral (227) [...] solteiros/viúvos (364)',
      'Súmula 37 STJ: São cumuláveis as indenizações por dano material e dano moral oriundos do mesmo fato. Súmula 227 STJ: A pessoa jurídica pode sofrer dano moral. Súmula 364 STJ: O conceito de impenhorabilidade de bem de família abrange também o imóvel pertencente a pessoas solteiras, separadas e viúvas.',
      'Atenção à Súmula 385 STJ: da anotação irregular em cadastro de proteção ao crédito NÃO cabe indenização por dano moral quando preexistente legítima inscrição!',U.stjSum,'Súmula STJ'),

    q('b10-j20a','meta-j20',10,'STJ','Súmula 111 e Súmula 336 STJ',
      'Os honorários advocatícios, nas ações previdenciárias, não incidem sobre as prestações vencidas após a sentença (Súmula 111), e a mulher que renunciou aos alimentos na separação judicial tem direito à pensão previdenciária por morte do ex-marido, comprovada a necessidade econômica superveniente (Súmula 336).',
      true,'Literalidade correta','','não incidem sobre prestações vencidas após a sentença (111) [...] necessidade econômica superveniente (336)',
      'Súmula 111 STJ: Os honorários advocatícios, nas ações previdenciárias, não incidem sobre as prestações vencidas após a sentença. Súmula 336 STJ: A mulher que renunciou aos alimentos na separação judicial tem direito à pensão previdenciária por morte do ex-marido, comprovada a necessidade econômica superveniente.',
      'Fechamento completo do Bloco 10 (Meta J20) — todas as 140 metas do seu plano cobertas!',U.stjSum,'Súmula STJ')
  ];

  global.LeiSeca = global.LeiSeca || {};
  global.LeiSeca.BANK_BLOCOS6A10 = BANK_BLOCOS6A10;
})(window);
