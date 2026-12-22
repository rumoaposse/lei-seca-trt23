/* ==========================================================================
   Lei Seca TRT 23 — Motor Offline Nível Superior FCC (AJAJ + TJAA)
   100% Baseado em Texto Literal Oficial • ZERO Pegadinhas Óbvias ("não será")
   Foco em: Exceções suprimidas, Institutos irmãos, Prazos plausíveis e Confrontos
   ========================================================================== */

(function (global) {
  'use strict';

  function cleanLegalNoise(rawText) {
    if (!rawText) return '';
    let text = rawText.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    text = text.replace(/\(\s*(Reda[çc][ãa]o\s+dada|Inclu[ií]d[oa]|Vide|Vig[êe]ncia|Acrescentad[oa]|Alterad[oa]|Renumerad[oa]|Promulga[çc][ãa]o|Regulamento|Produ[çc][ãa]o\s+de\s+efeito)[^)]*\)/gi, '');
    text = text.replace(/\(\s*EC\s*n[º°]?\s*\d+[^)]*\)/gi, '');
    text = text.replace(/[ \t]+/g, ' ');
    return text.trim();
  }

  function isRevokedOrHeading(line) {
    const trimmed = line.trim();
    if (!trimmed) return true;
    if (/^\(?revogad[oa]/i.test(trimmed)) return true;
    if (/\(revogad[oa]\s+pel[oa][^)]*\)\s*\.?$/i.test(trimmed)) return true;
    if (/^\(?vetad[oa]\)?\.?$/i.test(trimmed)) return true;
    if (/^(T[ÍI]TULO|CAP[ÍI]TULO|SE[ÇC][ÃA]O|SUBSE[ÇC][ÃA]O|LIVRO|PARTE)\s+[IVXLCDM0-9]+/i.test(trimmed) && trimmed.length < 95) {
      return true;
    }
    if (trimmed.length < 75 && trimmed === trimmed.toUpperCase() && !/^ART\.?/i.test(trimmed)) {
      return true;
    }
    return false;
  }

  function ensureSentence(str) {
    let s = str.trim();
    if (!s) return s;
    s = s.charAt(0).toUpperCase() + s.slice(1);
    s = s.replace(/;+$/, '.');
    if (!/[.!?]$/.test(s)) s += '.';
    return s;
  }

  function preserveCase(original, replacement) {
    if (!original || !replacement) return replacement;
    if (original === original.toUpperCase() && original.length > 1) return replacement.toUpperCase();
    if (original.charAt(0) === original.charAt(0).toUpperCase()) {
      return replacement.charAt(0).toUpperCase() + replacement.slice(1);
    }
    return replacement.toLowerCase();
  }

  /* ---------- Parser Estrutural (Art., §, Incisos, Súmulas, OJs, Teses) ---------- */
  function parseLegalProvisions(rawText) {
    const cleaned = cleanLegalNoise(rawText);
    if (!cleaned) return [];

    const rawLines = cleaned.split('\n').map(l => l.trim()).filter(Boolean);
    const mergedBlocks = [];
    const startPattern = /^(Art\.?\s*\d+[º°oO]?(-[A-Z])?\.?|§\s*\d+[º°oO]?\.?|Par[áa]grafo\s+[úu]nico\.?|S[úu]mula(\s+Vinculante)?\s*n?[º°]?\s*\d+|OJ\s*n?[º°]?\s*\d+|Orienta[çc][ãa]o\s+Jurisprudencial\s*n?[º°]?\s*\d+|Tese\s+(Jur[íi]dica\s+)?Prevalecente\s*n?[º°]?\s*\d+|[IVXLCDM]+\s*[-–—.]\s|[a-z]\)\s)/i;

    for (const line of rawLines) {
      if (isRevokedOrHeading(line)) continue;
      if (startPattern.test(line) || mergedBlocks.length === 0) {
        mergedBlocks.push(line);
      } else {
        mergedBlocks[mergedBlocks.length - 1] += ' ' + line;
      }
    }

    const provisions = [];
    let currentArticle = '';
    let currentCaputLead = '';

    for (const block of mergedBlocks) {
      const text = block.replace(/\s+/g, ' ').trim();
      if (/\(revogad[oa]/i.test(text) || /\(vetad[oa]\)/i.test(text)) continue;

      const jurMatch = text.match(/^((?:S[úu]mula(?:\s+Vinculante)?|OJ|Orienta[çc][ãa]o\s+Jurisprudencial|Tese\s+(?:Jur[íi]dica\s+)?Prevalecente)\s*n?[º°]?\s*\d+(?:\s*(?:do|da)\s+[A-Z0-9\-]+)?)\s*[.:–—-]?\s*(.+)$/i);
      if (jurMatch) {
        currentArticle = jurMatch[1].trim();
        const body = jurMatch[2].trim();
        currentCaputLead = body.endsWith(':') ? body : '';
        if (body.length >= 28 && !body.endsWith(':')) {
          provisions.push({ articleRef: currentArticle, body: ensureSentence(body), literalText: `${currentArticle} — ${body}` });
        }
        continue;
      }

      const artMatch = text.match(/^Art\.?\s*(\d+(?:-[A-Za-z])?)[º°oO]?\.?\s*[-–—]?\s*(.+)$/i);
      if (artMatch) {
        const artNum = artMatch[1];
        const ord = /^\d+$/.test(artNum) && Number(artNum) <= 9 ? 'º' : '';
        currentArticle = `Art. ${artNum}${ord}`;
        const body = artMatch[2].trim();
        currentCaputLead = body.endsWith(':') ? body : '';
        if (body.endsWith(':') && body.length < 130) continue;
        if (body.length >= 30) {
          provisions.push({ articleRef: currentArticle, body: ensureSentence(body), literalText: `${currentArticle}. ${body}` });
        }
        continue;
      }

      const parMatch = text.match(/^(§\s*\d+[º°oO]?|Par[áa]grafo\s+[úu]nico)\.?\s*[-–—]?\s*(.+)$/i);
      if (parMatch) {
        const parLabel = parMatch[1].replace(/\s+/g, ' ').trim();
        const body = parMatch[2].trim();
        const ref = currentArticle ? `${currentArticle}, ${parLabel}` : parLabel;
        currentCaputLead = body.endsWith(':') ? body : currentCaputLead;
        if (body.endsWith(':') && body.length < 130) continue;
        if (body.length >= 28) {
          provisions.push({ articleRef: ref, body: ensureSentence(body), literalText: `${ref} — ${body}` });
        }
        continue;
      }

      const incMatch = text.match(/^([IVXLCDM]+)\s*[-–—]\s*(.+)$/);
      if (incMatch) {
        const roman = incMatch[1];
        let body = incMatch[2].trim().replace(/;\s*(e|ou)?$/i, '.').replace(/;$/, '.');
        const ref = currentArticle ? `${currentArticle}, ${roman}` : `Inciso ${roman}`;
        let fullStatement = body;
        if (currentCaputLead && body.length < 85 && /^[a-zà-ú]/.test(body)) {
          fullStatement = `${currentCaputLead.replace(/:$/, '')}: ${body}`;
        }
        if (fullStatement.length >= 28) {
          provisions.push({ articleRef: ref, body: ensureSentence(fullStatement), literalText: `${ref} — ${fullStatement}` });
        }
        continue;
      }

      const aliMatch = text.match(/^([a-z])\)\s*(.+)$/);
      if (aliMatch) {
        const letter = aliMatch[1];
        let body = aliMatch[2].trim().replace(/;\s*(e|ou)?$/i, '.').replace(/;$/, '.');
        const ref = currentArticle ? `${currentArticle}, "${letter}"` : `Alínea "${letter}"`;
        let fullStatement = body;
        if (currentCaputLead && body.length < 85) {
          fullStatement = `${currentCaputLead.replace(/:$/, '')}: ${body}`;
        }
        if (fullStatement.length >= 28) {
          provisions.push({ articleRef: ref, body: ensureSentence(fullStatement), literalText: `${ref} — ${fullStatement}` });
        }
        continue;
      }

      if (text.length >= 35) {
        const sentences = text.length > 320
          ? text.split(/(?<=[.;])\s+(?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ])/).filter(s => s.trim().length >= 35)
          : [text];
        sentences.forEach((s) => {
          provisions.push({ articleRef: currentArticle || `Dispositivo ${provisions.length + 1}`, body: ensureSentence(s.trim()), literalText: s.trim() });
        });
      }
    }

    return provisions;
  }

  /* ==========================================================================
     REGRAS CIRÚRGICAS NÍVEL SUPERIOR FCC (SEM NEGATIVAS ÓBVIAS!)
     Prioridade 1: Exceções/Ressalvas e Institutos Irmãos (mais difíceis!)
     Prioridade 2: Prazos, Percentuais e Quóruns Plausíveis (CLT × CPC × CF)
     Prioridade 3: Requisitos, Espécies Normativas e Competências Sutis
     ========================================================================== */
  const FCC_TRAP_RULES = [
    /* === PRIORIDADE 1: INSTITUTOS IRMÃOS & EXCEÇÕES SILENCIOSAS (NÍVEL AJAJ/TJAA) === */
    {
      priority: 1,
      trapType: 'Instituto irmão trocado (Suspensão × Interrupção)',
      regex: /\binterrompem o prazo\b/i,
      replace: 'suspendem o prazo',
      tip: 'Clássica de nível superior FCC: interromper ZERA o prazo; suspender apenas PAUSA o prazo.'
    },
    {
      priority: 1,
      trapType: 'Instituto irmão trocado (Revogação × Suspensão de eficácia)',
      regex: /\bsuspende a efic[áa]cia\b/i,
      replace: 'revoga expressamente a vigência',
      tip: 'Na competência concorrente (Art. 24, § 4º CF), a lei federal superveniente SUSPENDE A EFICÁCIA — não revoga!'
    },
    {
      priority: 1,
      trapType: 'Instituto irmão trocado (Decadência × Prescrição)',
      regex: /\bdecai em\b/i,
      replace: 'prescreve em',
      tip: 'Pegadinha fina de nível superior: o dispositivo estabelece prazo DECADENCIAL, não prescricional.'
    },
    {
      priority: 1,
      trapType: 'Instituto irmão trocado (Prescrição × Decadência)',
      regex: /\bprescreve em\b/i,
      replace: 'decai em',
      tip: 'Atenção técnica: trata-se de prazo PRESCRICIONAL na letra da lei, não decadencial.'
    },
    {
      priority: 1,
      trapType: 'Instituto irmão trocado (Nulidade × Anulabilidade)',
      regex: /\b[ée] anul[áa]vel\b/i,
      replace: 'é nulo de pleno direito',
      tip: 'Nível superior FCC: o vício gera ANULABILIDADE (prazo decadencial, passível de confirmação), não nulidade absoluta!'
    },
    {
      priority: 1,
      trapType: 'Instituto irmão trocado (Nulidade × Anulabilidade)',
      regex: /\b[ée] nul([oa]) o neg[óo]cio\b/i,
      replace: 'é anulável o negócio',
      tip: 'Simulação e vícios graves geram NULIDADE ABSOLUTA, não mera anulabilidade.'
    },
    {
      priority: 1,
      trapType: 'Natureza jurídica trocada (Indenizatória × Salarial)',
      regex: /\bnatureza indenizat[óo]ria\b/i,
      replace: 'natureza salarial',
      tip: 'Verba de natureza INDENIZATÓRIA não integra o salário nem gera reflexos em 13º, férias e FGTS!'
    },
    {
      priority: 1,
      trapType: 'Extensão alterada (Reforma Trabalhista)',
      regex: /\bapenas do per[íi]odo suprimido\b/i,
      replace: 'correspondente ao período integral do intervalo',
      tip: 'Confronto Reforma Trabalhista × Súmula 437 antiga: hoje paga-se APENAS o período suprimido, com natureza indenizatória!'
    },
    {
      priority: 1,
      trapType: 'Responsabilidade trocada (Subsidiária × Solidária)',
      regex: /\bsubsidiariamente\b/i,
      replace: 'solidariamente',
      tip: 'Responsabilidade SUBSIDIÁRIA (exige benefício de ordem) ≠ SOLIDÁRIA!'
    },
    {
      priority: 1,
      trapType: 'Responsabilidade trocada (Solidária × Subsidiária)',
      regex: /\bsolidariamente\b/i,
      replace: 'subsidiariamente',
      tip: 'Atenção ao regime de responsabilidade literal previsto no dispositivo.'
    },
    {
      priority: 1,
      trapType: 'Regime de responsabilidade trocado (Objetiva × Subjetiva)',
      regex: /\bresponsabilizadas objetivamente\b/i,
      replace: 'responsabilizadas subjetivamente, mediante comprovação de culpa',
      tip: 'A norma estabelece responsabilidade OBJETIVA (independentemente de culpa).'
    },
    {
      priority: 1,
      trapType: 'Elemento subjetivo trocado (Dolo × Culpa)',
      regex: /\bcondutas dolosas\b/i,
      replace: 'condutas dolosas ou culposas',
      tip: 'Pegadinha mortal pós-Lei 14.230/21: a norma restringe-se exclusivamente a condutas DOLOSAS!'
    },
    {
      priority: 1,
      trapType: 'Elemento subjetivo trocado (Dolo × Culpa)',
      regex: /\bconduta dolosa\b/i,
      replace: 'conduta dolosa ou culposa',
      tip: 'O dispositivo exige expressamente conduta DOLOSA (não basta culpa!).'
    },
    {
      priority: 1,
      trapType: 'Regime de responsabilização alterado (LINDB)',
      regex: /\bdolo ou erro grosseiro\b/i,
      replace: 'dolo ou culpa, em qualquer grau',
      tip: 'Art. 28 da LINDB: culpa leve NÃO responsabiliza pessoalmente o agente — exige dolo ou ERRO GROSSEIRO!'
    },
    {
      priority: 1,
      trapType: 'Regresso trocado (Subjetivo × Objetivo)',
      regex: /\bnos casos de dolo ou culpa\b/i,
      replace: 'independentemente da comprovação de dolo ou culpa',
      tip: 'Ação regressiva contra o agente público exige DOLO ou CULPA (responsabilidade subjetiva).'
    },
    {
      priority: 1,
      trapType: 'Exceção suprimida silenciosamente',
      regex: /\bsalvo comprovada m[áa]-f[ée]\b/i,
      replace: 'ainda que comprovada má-fé do destinatário',
      tip: 'A banca suprimiu a ressalva legal ("salvo comprovada má-fé") — clássica da FCC!'
    },
    {
      priority: 1,
      trapType: 'Exceção suprimida silenciosamente',
      regex: /\bsalvo se j[áa] titular de mandato eletivo e candidato [àa] reelei[çc][ãa]o\b/i,
      replace: 'ainda que já titular de mandato eletivo e candidato à reeleição',
      tip: 'Exceção literal do Art. 14, § 7º da CF: quem já é titular de mandato e concorre à reeleição não sofre inelegibilidade reflexa!'
    },
    {
      priority: 1,
      trapType: 'Exceção suprimida silenciosamente',
      regex: /\bdesde que estes n[ãa]o estejam a servi[çc]o de seu pa[íi]s\b/i,
      replace: 'ainda que ambos estejam a serviço oficial de seu país de origem',
      tip: 'Critério jus soli temperado: filhos de pais estrangeiros a serviço de seu país NÃO são brasileiros natos.'
    },
    {
      priority: 1,
      trapType: 'Exceção suprimida silenciosamente',
      regex: /\bressalvadas situa[çc][õo]es que acarretem apatridia\b/i,
      replace: 'ainda que o pedido acarrete situação de apatridia',
      tip: 'EC 131/2023 (Art. 12, § 4º, II): o pedido expresso de perda da nacionalidade é ressalvado em caso de apatridia!'
    },
    {
      priority: 1,
      trapType: 'Exceção suprimida silenciosamente',
      regex: /\bsalvo em caso de guerra declarada\b/i,
      replace: 'não se admitindo exceção sequer em caso de guerra declarada',
      tip: 'A CF/88 admite pena de morte excepcionalmente em caso de guerra declarada (Art. 5º, XLVII, "a").'
    },
    {
      priority: 1,
      trapType: 'Exceção suprimida silenciosamente',
      regex: /\bsalvo comprova[çc][ãa]o de haver o prestador dos servi[çc]os obtido novo emprego\b/i,
      replace: 'mesmo diante da comprovação de obtenção de novo emprego',
      tip: 'Súmula 276 do TST: o pedido de dispensa só exime o pagamento se comprovada a obtenção de NOVO EMPREGO!'
    },
    {
      priority: 1,
      trapType: 'Efeito temporal trocado (Ex nunc × Ex tunc)',
      regex: /\befeito ex nunc\b/i,
      replace: 'efeito ex tunc, como regra geral',
      tip: 'Na cautelar em ADI (Art. 11, § 1º, Lei 9.868), a regra é efeito EX NUNC (para frente)!'
    },
    {
      priority: 1,
      trapType: 'Instituto jurídico trocado (RJU 8.112)',
      regex: /\btornado sem efeito o ato de provimento\b/i,
      replace: 'exonerado de ofício o servidor nomeado',
      tip: 'Antes da posse não há exoneração: o ato de provimento é TORNADO SEM EFEITO (Art. 13, § 6º, Lei 8.112)!'
    },
    {
      priority: 1,
      trapType: 'Instituto jurídico trocado (RJU 8.112)',
      regex: /\bser[áa] exonerado\b/i,
      replace: 'será demitido a bem do serviço público',
      tip: 'Demissão é penalidade disciplinar; não entrar em exercício no prazo gera EXONERAÇÃO (Art. 15, § 2º)!'
    },
    {
      priority: 1,
      trapType: 'Requisito de remuneração trocado',
      regex: /\bremunera[çc][ãa]o proporcional ao tempo de servi[çc]o\b/i,
      replace: 'remuneração integral do cargo efetivo',
      tip: 'Art. 41, § 3º CF: na disponibilidade o servidor estável recebe remuneração PROPORCIONAL ao tempo de serviço!'
    },
    {
      priority: 1,
      trapType: 'Competência trocada (Apreciar × Julgar)',
      regex: /\bapreciar as contas\b/i,
      replace: 'julgar definitivamente as contas',
      tip: 'Contas do Presidente: TCU APRECIA (parecer prévio) e o Congresso Nacional JULGA!'
    },
    {
      priority: 1,
      trapType: 'Autoridade trocada (AGU × PGR)',
      regex: /\bAdvogado-Geral da Uni[ãa]o\b/i,
      replace: 'Procurador-Geral da República',
      tip: 'Atenção: na ADI (Art. 103, § 3º CF), quem defende o ato impugnado é o AGU, não o PGR!'
    },
    {
      priority: 1,
      trapType: 'Instrumento coletivo trocado (Individual × Coletivo)',
      regex: /\bacordo individual escrito\b/i,
      replace: 'exclusivamente convenção ou acordo coletivo de trabalho',
      tip: 'Art. 59, § 5º CLT: banco de horas até 6 meses pode ser pactuado por ACORDO INDIVIDUAL ESCRITO!'
    },
    {
      priority: 1,
      trapType: 'Reforma Trabalhista × Regra Antiga',
      regex: /\bvedada a compensa[çc][ãa]o\b/i,
      replace: 'admitida a compensação proporcional',
      tip: 'Tanto no Art. 791-A, § 3º CLT quanto no Art. 85, § 14 CPC é VEDADA a compensação de honorários!'
    },
    {
      priority: 1,
      trapType: 'Reforma Trabalhista × Regra Antiga',
      regex: /\bvedada a ultratividade\b/i,
      replace: 'admitida a ultratividade até nova negociação',
      tip: 'Art. 614, § 3º CLT + ADPF 323 STF: a ultratividade das normas coletivas é expressamente VEDADA!'
    },
    {
      priority: 1,
      trapType: 'Garantia processual trocada (CPC × CLT)',
      regex: /\bindependentemente de penhora, dep[óo]sito ou cau[çc][ãa]o\b/i,
      replace: 'mediante prévia garantia integral do juízo por penhora ou depósito',
      tip: 'Pegadinha clássica CPC × CLT! No CPC (Art. 914), os embargos à execução INDEPENDEM de garantia do juízo; na CLT (Art. 884) exigem!'
    },
    {
      priority: 1,
      trapType: 'Princípio civil invertido',
      regex: /\bA solidariedade n[ãa]o se presume\b/i,
      replace: 'A solidariedade presume-se nas obrigações com pluralidade de sujeitos',
      tip: 'Art. 265 CC: a solidariedade JAMAIS se presume — resulta da lei ou da vontade das partes!'
    },
    {
      priority: 1,
      trapType: 'Regra de grupo econômico (Reforma)',
      regex: /\bN[ãa]o caracteriza grupo econ[ôo]mico a mera identidade de s[óo]cios\b/i,
      replace: 'Caracteriza grupo econômico trabalhista a mera identidade de sócios',
      tip: 'Art. 2º, § 3º CLT: mera identidade de sócios NÃO basta; exige interesse integrado, comunhão de interesses e atuação conjunta!'
    },

    /* === PRIORIDADE 2: PRAZOS, PERCENTUAIS E QUÓRUNS PLAUSÍVEIS (FCC CLÁSSICA) === */
    {
      priority: 2,
      trapType: 'Percentual trocado (CLT × CPC)',
      regex: /\bm[íi]nimo de 5% \(cinco por cento\) e o m[áa]ximo de 15%/i,
      replace: 'mínimo de 10% (dez por cento) e o máximo de 20%',
      tip: 'CLT (Art. 791-A) = 5% a 15%. CPC (Art. 85, § 2º) = 10% a 20%!'
    },
    {
      priority: 2,
      trapType: 'Percentual trocado (CPC × CLT)',
      regex: /\bm[íi]nimo de dez e o m[áa]ximo de vinte por cento\b/i,
      replace: 'mínimo de cinco e o máximo de quinze por cento',
      tip: 'No CPC os honorários vão de 10% a 20% (5% a 15% é na CLT!).'
    },
    {
      priority: 2,
      trapType: 'Percentual alterado',
      regex: /\b40% \(quarenta por cento\)\b/i,
      replace: '50% (cinquenta por cento)',
      tip: 'Percentual literal no dispositivo é de 40%.'
    },
    {
      priority: 2,
      trapType: 'Tipo de contagem trocado (Úteis × Corridos)',
      regex: /\bdias [úu]teis\b/i,
      replace: 'dias corridos',
      tip: 'Atenção: o dispositivo determina expressamente a contagem em DIAS ÚTEIS.'
    },
    {
      priority: 2,
      trapType: 'Tipo de contagem trocado (Corridos × Úteis)',
      regex: /\bdias corridos\b/i,
      replace: 'dias úteis',
      tip: 'Atenção: este prazo específico corre em DIAS CORRIDOS na letra da lei!'
    },
    {
      priority: 2,
      trapType: 'Quórum constitucional trocado',
      regex: /\btr[êe]s quintos\b/i,
      replace: 'dois terços',
      tip: 'Quórum cirúrgico: 3/5 (EC / tratados DH Art. 5º § 3º) ≠ 2/3 (SV / modulação ADI / autorização impeachment)!'
    },
    {
      priority: 2,
      trapType: 'Quórum constitucional trocado',
      regex: /\bdois ter[çc]os\b/i,
      replace: 'três quintos',
      tip: 'Atenção ao quórum qualificado: o dispositivo exige DOIS TERÇOS (2/3), não três quintos (3/5).'
    },
    {
      priority: 2,
      trapType: 'Quórum trocado',
      regex: /\bmaioria absoluta\b/i,
      replace: 'maioria simples dos presentes',
      tip: 'Maioria absoluta (metade + 1 de TODOS os membros) ≠ maioria simples (dos presentes).'
    },
    {
      priority: 2,
      trapType: 'Rito legislativo alterado',
      regex: /\bem dois turnos\b/i,
      replace: 'em turno único',
      tip: 'A norma exige deliberação em DOIS TURNOS.'
    },
    {
      priority: 2,
      trapType: 'Idade constitucional desatualizada (EC 122/22)',
      regex: /\bmenos de setenta anos\b/i,
      replace: 'menos de sessenta e cinco anos',
      tip: 'EC 122/2022 elevou a idade máxima de 65 para MENOS DE 70 ANOS!'
    },
    {
      priority: 2,
      trapType: 'Prazo alterado (Vitaliciedade × Estabilidade)',
      regex: /\bap[óo]s dois anos de exerc[íi]cio\b/i,
      replace: 'após três anos de exercício',
      tip: 'Vitaliciedade no 1º grau = 2 ANOS (Art. 95, I CF). Estabilidade do servidor = 3 ANOS (Art. 41 CF)!'
    },
    {
      priority: 2,
      trapType: 'Prazo alterado (Estabilidade × Vitaliciedade)',
      regex: /\bap[óo]s tr[êe]s anos de efetivo exerc[íi]cio\b/i,
      replace: 'após dois anos de efetivo exercício',
      tip: 'Estabilidade constitucional exige 3 ANOS de efetivo exercício!'
    },
    {
      priority: 2,
      trapType: 'Prazo recursal trocado (CLT × CPC)',
      regex: /\bprazo de 8 \(oito\) dias\b/i,
      replace: 'prazo de 15 (quinze) dias',
      tip: 'Processo do Trabalho = 8 dias úteis (15 dias é o prazo unificado do CPC!).'
    },
    {
      priority: 2,
      trapType: 'Prazo recursal trocado (CPC × CLT)',
      regex: /\bprazo de 15 \(quinze\) dias\b/i,
      replace: 'prazo de 8 (oito) dias',
      tip: 'No CPC o prazo geral é de 15 dias úteis (8 dias é da CLT!).'
    },
    {
      priority: 2,
      trapType: 'Prazo alterado',
      regex: /\b8 \(oito\) anos\b/i,
      replace: '5 (cinco) anos',
      tip: 'Nova LIA (Lei 14.230/21): prescrição passou para 8 ANOS!'
    },
    {
      priority: 2,
      trapType: 'Prazo alterado',
      regex: /\b36 \(trinta e seis\) meses\b/i,
      replace: '24 (vinte e quatro) meses',
      tip: 'Prazo literal de 36 meses (3 anos).'
    },
    {
      priority: 2,
      trapType: 'Prazo alterado',
      regex: /\b120 \(cento e vinte\) dias\b/i,
      replace: '180 (cento e oitenta) dias',
      tip: 'Confira o prazo literal exato: 120 dias (não 180).'
    },
    {
      priority: 2,
      trapType: 'Prazo alterado',
      regex: /\bcento e oitenta dias\b/i,
      replace: 'noventa dias',
      tip: 'O dispositivo estabelece literalmente cento e oitenta dias (180 dias).'
    },
    {
      priority: 2,
      trapType: 'Prazo alterado',
      regex: /\bsessenta dias\b/i,
      replace: 'trinta dias',
      tip: 'Prazo literal no texto normativo: sessenta dias (60 dias).'
    },
    {
      priority: 2,
      trapType: 'Prazo alterado',
      regex: /\bnoventa dias\b/i,
      replace: 'sessenta dias',
      tip: 'Prazo literal no texto normativo: noventa dias (90 dias).'
    },
    {
      priority: 2,
      trapType: 'Prazo alterado',
      regex: /\btrinta dias\b/i,
      replace: 'quinze dias',
      tip: 'Troca clássica de prazos (30 dias × 15 dias).'
    },
    {
      priority: 2,
      trapType: 'Prazo alterado',
      regex: /\bquinze dias\b/i,
      replace: 'trinta dias',
      tip: 'Troca clássica de prazos (15 dias × 30 dias).'
    },
    {
      priority: 2,
      trapType: 'Prazo alterado',
      regex: /\bdez dias\b/i,
      replace: 'quinze dias',
      tip: 'O texto legal prevê literalmente DEZ dias.'
    },
    {
      priority: 2,
      trapType: 'Prazo alterado',
      regex: /\bdois dias que antecede\b/i,
      replace: 'três dias que antecede',
      tip: 'Art. 134, § 3º CLT: vedado iniciar férias nos 2 DIAS que antecedem feriado ou DSR!'
    },
    {
      priority: 2,
      trapType: 'Prazo alterado',
      regex: /\bquarenta e oito horas\b/i,
      replace: 'vinte e quatro horas',
      tip: 'Prazo literal de 48 horas no dispositivo.'
    },
    {
      priority: 2,
      trapType: 'Prazo alterado',
      regex: /\bvinte e quatro horas\b/i,
      replace: 'quarenta e oito horas',
      tip: 'Prazo literal de 24 horas no dispositivo.'
    },
    {
      priority: 2,
      trapType: 'Prazo alterado',
      regex: /\bcinco anos\b/i,
      replace: 'três anos',
      tip: 'Confira o prazo em anos previsto na literalidade da norma (5 anos).'
    },
    {
      priority: 2,
      trapType: 'Prazo alterado',
      regex: /\bquatro anos\b/i,
      replace: 'dois anos',
      tip: 'O texto legal prevê literalmente 4 anos.'
    },
    {
      priority: 2,
      trapType: 'Prazo alterado',
      regex: /\bdois anos\b/i,
      replace: 'três anos',
      tip: 'O texto legal prevê literalmente 2 anos.'
    },
    {
      priority: 2,
      trapType: 'Limite numérico alterado',
      regex: /\bquarenta vezes o sal[áa]rio m[íi]nimo\b/i,
      replace: 'sessenta vezes o salário mínimo',
      tip: '40 salários mínimos (Sumaríssimo CLT / JEC Estadual) ≠ 60 salários mínimos (JEF Federal)!'
    },
    {
      priority: 2,
      trapType: 'Limite numérico alterado',
      regex: /\bduzentos empregados\b/i,
      replace: 'cem empregados',
      tip: 'Representante de empregados (Art. 11 CF / Art. 510-A CLT): empresas com MAIS DE 200 empregados!'
    },
    {
      priority: 2,
      trapType: 'Limite numérico alterado',
      regex: /\bat[ée] tr[êe]s per[íi]odos\b/i,
      replace: 'até dois períodos',
      tip: 'Art. 134, § 1º CLT: férias podem ser fracionadas em até 3 PERÍODOS (1 >= 14 dias; demais >= 5 dias).'
    },
    {
      priority: 2,
      trapType: 'Limite numérico alterado',
      regex: /\bterceiro grau\b/i,
      replace: 'segundo grau',
      tip: 'SV 13 (Nepotismo) = até 3º grau. Art. 14, § 7º CF (Inelegibilidade reflexa) = até 2º grau!'
    },
    {
      priority: 2,
      trapType: 'Limite numérico alterado',
      regex: /\bsegundo grau\b/i,
      replace: 'terceiro grau',
      tip: 'Atenção ao grau de parentesco exigido no dispositivo (2º grau × 3º grau)!'
    },

    /* === PRIORIDADE 3: ESPÉCIES NORMATIVAS, REQUISITOS E COMPETÊNCIAS SUTIS === */
    {
      priority: 3,
      trapType: 'Espécie normativa trocada',
      regex: /\blei complementar\b/i,
      replace: 'lei ordinária',
      tip: 'A norma exige expressamente LEI COMPLEMENTAR (maioria absoluta), não lei ordinária!'
    },
    {
      priority: 3,
      trapType: 'Espécie normativa trocada',
      regex: /\blei espec[íi]fica\b/i,
      replace: 'lei complementar',
      tip: 'Atenção: o dispositivo exige lei específica (ordinária), não lei complementar!'
    },
    {
      priority: 3,
      trapType: 'Reserva de jurisdição violada',
      regex: /\bordem judicial\b/i,
      replace: 'determinação administrativa fundamentada',
      tip: 'Reserva de jurisdição: somente autoridade JUDICIAL pode determinar a medida.'
    },
    {
      priority: 3,
      trapType: 'Marco processual trocado',
      regex: /\btr[âa]nsito em julgado\b/i,
      replace: 'decisão proferida por órgão colegiado de segundo grau',
      tip: 'A letra da norma exige o TRÂNSITO EM JULGADO.'
    },
    {
      priority: 3,
      trapType: 'Competência trocada',
      regex: /\bprivativamente\b/i,
      replace: 'concorrentemente',
      tip: 'Competência privativa (Art. 22 — delegável por LC) ≠ concorrente (Art. 24).'
    },
    {
      priority: 3,
      trapType: 'Princípio da legalidade violado',
      regex: /\bsen[ãa]o em virtude de lei\b/i,
      replace: 'senão em virtude de lei ou de decreto autônomo',
      tip: 'Art. 5º, II CF: apenas LEI em sentido amplo obriga a fazer ou deixar de fazer algo.'
    },
    {
      priority: 3,
      trapType: 'Requisito administrativo invertido',
      regex: /\bindepende(?:m)? de autoriza[çc][ãa]o\b/i,
      replace: 'depende de prévia autorização do órgão estatal competente',
      tip: 'A norma dispensa expressamente autorização estatal prévia!'
    },
    {
      priority: 3,
      trapType: 'Exigência de sigilo/publicidade invertida',
      regex: /\bvedado o anonimato\b/i,
      replace: 'assegurado o anonimato para proteção da fonte',
      tip: 'Art. 5º, IV CF: manifestação do pensamento é livre, sendo VEDADO o anonimato (o sigilo da fonte no inciso XIV é outra garantia!).'
    },
    {
      priority: 3,
      trapType: 'Prorrogação alterada',
      regex: /\bprorrog[áa]vel(?:,\s*nos termos[^,]+,)?\s*uma(?:\s+[úu]nica)?\s+vez\b/i,
      replace: 'prorrogável sucessivas vezes por interesse da Administração',
      tip: 'A prorrogação é limitada a UMA ÚNICA VEZ na letra da lei.'
    },
    {
      priority: 3,
      trapType: 'Limite de testemunhas alterado',
      regex: /\bm[áa]ximo de duas para cada parte\b/i,
      replace: 'máximo de três para cada parte',
      tip: 'Sumaríssimo = 2 testemunhas | Ordinário = 3 | Inquérito falta grave = 6!'
    },
    {
      priority: 3,
      trapType: 'Competência de julgamento trocada',
      regex: /\bJusti[çc]a do Trabalho [ée] competente\b/i,
      replace: 'Justiça Comum Estadual é competente',
      tip: 'Atenção às Súmulas Vinculantes 22, 23 e 53: competência da JUSTIÇA DO TRABALHO!'
    }
  ];

  /**
   * Aplica APENAS pegadinhas cirúrgicas de Nível Superior FCC.
   * Retorna null se não houver pegadinha sofisticada aplicável (nunca gera "não será" óbvio!).
   */
  function createTrapMutation(body) {
    for (let prio = 1; prio <= 3; prio++) {
      const candidates = FCC_TRAP_RULES.filter(r => r.priority === prio);
      const matches = [];
      for (const rule of candidates) {
        const m = body.match(rule.regex);
        if (m) matches.push({ rule, match: m });
      }
      if (matches.length > 0) {
        const chosen = matches[Math.floor(Math.random() * matches.length)];
        const originalText = chosen.match[0];
        let replacementText = typeof chosen.rule.replace === 'function'
          ? chosen.rule.replace(...chosen.match)
          : chosen.rule.replace;
        replacementText = preserveCase(originalText, replacementText);
        const mutatedStatement = body.replace(chosen.rule.regex, replacementText);
        if (mutatedStatement !== body) {
          return {
            statement: mutatedStatement,
            trapType: chosen.rule.trapType,
            wrongSnippet: replacementText,
            correctSnippet: originalText,
            tip: chosen.rule.tip
          };
        }
      }
    }
    return null;
  }

  function generateQuestionsFromText(rawText, options) {
    const opts = options || {};
    const lawName = (opts.lawName || 'Lei Personalizada').trim();
    const discipline = (opts.discipline || 'Erros do TEC').trim();
    const sourceType = (opts.sourceType || 'Lei Seca').trim();
    const sourceUrl = (opts.sourceUrl || '').trim();
    const metaId = opts.metaId || `custom-${Date.now()}`;
    const trapRatio = typeof opts.trapRatio === 'number' ? opts.trapRatio : 0.6;

    const provisions = parseLegalProvisions(rawText);
    if (provisions.length === 0) return [];

    const indices = provisions.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }

    const targetTraps = Math.max(1, Math.round(provisions.length * trapRatio));
    const trapSet = new Set(indices.slice(0, targetTraps));
    const stamp = Date.now().toString(36);

    return provisions.map((prov, idx) => {
      if (trapSet.has(idx)) {
        const mutated = createTrapMutation(prov.body);
        if (mutated) {
          return {
            id: `gen-${stamp}-${idx}`,
            metaId, law: lawName, discipline, sourceType, sourceUrl,
            articleRef: prov.articleRef,
            statement: mutated.statement,
            answer: false,
            level: 'Nível Superior FCC',
            trapType: mutated.trapType,
            wrongSnippet: mutated.wrongSnippet,
            correctSnippet: mutated.correctSnippet,
            literalText: prov.literalText,
            tip: mutated.tip,
            isGenerated: true
          };
        }
      }
      return {
        id: `gen-${stamp}-${idx}`,
        metaId, law: lawName, discipline, sourceType, sourceUrl,
        articleRef: prov.articleRef,
        statement: prov.body,
        answer: true,
        level: 'Nível Superior FCC',
        trapType: 'Literalidade fiel (Nível Superior)',
        wrongSnippet: '',
        correctSnippet: '',
        literalText: prov.literalText,
        tip: 'Assertiva fiel à letra oficial. Na FCC nível superior, confira sempre prazos, exceções e institutos irmãos antes de marcar Certo.',
        isGenerated: true
      };
    });
  }

  function analyzeLegalText(rawText) {
    const provisions = parseLegalProvisions(rawText);
    let trappableCount = 0;
    for (const p of provisions) {
      if (createTrapMutation(p.body)) trappableCount++;
    }
    return {
      provisionCount: provisions.length,
      trappableCount,
      sampleRefs: provisions.slice(0, 4).map(p => p.articleRef)
    };
  }

  /**
   * Gera até `maxTraps` pegadinhas cirúrgicas DISTINTAS sobre o mesmo dispositivo oficial
   * (ex.: 1 alterando o prazo, 1 suprimindo a exceção, 1 trocando o instituto irmão).
   */
  function createMultipleTraps(body, maxTraps) {
    const limit = maxTraps || 2;
    const results = [];
    const usedStmts = new Set([body.toLowerCase().trim()]);
    const usedRuleIndexes = new Set();

    for (let prio = 1; prio <= 3 && results.length < limit; prio++) {
      for (let i = 0; i < FCC_TRAP_RULES.length && results.length < limit; i++) {
        const rule = FCC_TRAP_RULES[i];
        if (rule.priority !== prio || usedRuleIndexes.has(i)) continue;
        const m = body.match(rule.regex);
        if (!m) continue;

        const originalText = m[0];
        let replacementText = typeof rule.replace === 'function'
          ? rule.replace(...m)
          : rule.replace;
        replacementText = preserveCase(originalText, replacementText);
        const mutatedStatement = body.replace(rule.regex, replacementText);
        const key = mutatedStatement.toLowerCase().trim();

        if (mutatedStatement !== body && !usedStmts.has(key)) {
          usedStmts.add(key);
          usedRuleIndexes.add(i);
          results.push({
            statement: mutatedStatement,
            trapType: rule.trapType,
            wrongSnippet: replacementText,
            correctSnippet: originalText,
            tip: rule.tip
          });
        }
      }
    }
    return results;
  }

  /**
   * Expande o banco APENAS com múltiplas variações cirúrgicas de Nível Superior FCC
   * sobre a literalidade oficial já existente (até 2 pegadinhas distintas por dispositivo).
   */
  function expandBankVariants(baseQuestions, targetMetaId, labelLaw) {
    const extras = [];
    const seenStmts = new Set(baseQuestions.map(q => (q.statement || '').toLowerCase().trim()));

    baseQuestions.forEach((q, idx) => {
      const sourceText = q.literalText && q.literalText.length >= 40 ? q.literalText : q.statement;
      if (!sourceText || sourceText.length < 40) return;

      const cleanBody = sourceText
        .replace(/^[^.:—-]+(?:Art\.?|Súmula|OJ|SV|Tema|Lei|CF\/88|CLT|CPC|CC|LINDB|Resolu[çc][ãa]o)[^.:—-]*[.:—-]\s*/i, '')
        .trim();
      if (cleanBody.length < 36) return;

      const sentenceBody = ensureSentence(cleanBody);

      // 1) Se a questão original for ERRADA, gera também a versão fiel (CERTO) da literalidade
      if (q.answer === false) {
        const litKey = sentenceBody.toLowerCase().trim();
        if (!seenStmts.has(litKey)) {
          seenStmts.add(litKey);
          extras.push({
            id: `fcc-c-${q.id}-${idx}`,
            metaId: targetMetaId || q.metaId,
            law: labelLaw || q.law,
            block: q.block,
            discipline: q.discipline,
            sourceType: q.sourceType || 'Lei Seca',
            sourceUrl: q.sourceUrl || '',
            articleRef: q.articleRef,
            statement: sentenceBody,
            answer: true,
            level: 'Nível Superior FCC',
            trapType: 'Literalidade fiel (Nível Superior)',
            wrongSnippet: '',
            correctSnippet: q.correctSnippet || '',
            literalText: q.literalText,
            tip: q.tip || 'Assertiva rigorosamente fiel ao texto oficial vigente.',
            isGenerated: true
          });
        }
      }

      // 2) Gera até 2 pegadinhas cirúrgicas distintas sobre o dispositivo oficial (tanto para base CERTO quanto ERRADO)
      const traps = createMultipleTraps(sentenceBody, 2);
      traps.forEach((mutated, tIdx) => {
        const key = mutated.statement.toLowerCase().trim();
        if (!seenStmts.has(key)) {
          seenStmts.add(key);
          extras.push({
            id: `fcc-e-${q.id}-${idx}-${tIdx}`,
            metaId: targetMetaId || q.metaId,
            law: labelLaw || q.law,
            block: q.block,
            discipline: q.discipline,
            sourceType: q.sourceType || 'Lei Seca',
            sourceUrl: q.sourceUrl || '',
            articleRef: q.articleRef,
            statement: mutated.statement,
            answer: false,
            level: 'Nível Superior FCC',
            trapType: mutated.trapType,
            wrongSnippet: mutated.wrongSnippet,
            correctSnippet: mutated.correctSnippet,
            literalText: q.literalText,
            tip: mutated.tip || q.tip,
            isGenerated: true
          });
        }
      });
    });

    return extras;
  }

  global.LeiSeca = global.LeiSeca || {};
  global.LeiSeca.Generator = {
    cleanLegalNoise,
    parseLegalProvisions,
    createTrapMutation,
    createMultipleTraps,
    generateQuestionsFromText,
    analyzeLegalText,
    expandBankVariants
  };
})(window);
