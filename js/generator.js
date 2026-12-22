/* ==========================================================================
   Lei Seca Flash — Motor Offline de Parsing e Geração de Pegadinhas
   100% Offline • Especializado na sintaxe de Lei Seca Brasileira (Planalto/PDF)
   ========================================================================== */

(function (global) {
  'use strict';

  /* ---------- Limpeza de ruído de Planalto / PDF ---------- */
  function cleanLegalNoise(rawText) {
    if (!rawText) return '';
    let text = rawText.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

    // Remove anotações legislativas típicas do Planalto entre parênteses
    text = text.replace(/\(\s*(Reda[çc][ãa]o\s+dada|Inclu[ií]d[oa]|Vide|Vig[êe]ncia|Acrescentad[oa]|Alterad[oa]|Renumerad[oa]|Promulga[çc][ãa]o|Regulamento|Produ[çc][ãa]o\s+de\s+efeito)[^)]*\)/gi, '');
    // Remove referências de notas tipo "(EC nº 45/2004)"
    text = text.replace(/\(\s*EC\s*n[º°]?\s*\d+[^)]*\)/gi, '');

    // Normaliza espaços múltiplos mantendo quebras de linha
    text = text.replace(/[ \t]+/g, ' ');
    return text.trim();
  }

  function isRevokedOrHeading(line) {
    const trimmed = line.trim();
    if (!trimmed) return true;
    if (/^\(?revogad[oa]/i.test(trimmed)) return true;
    if (/\(revogad[oa]\s+pel[oa][^)]*\)\s*\.?$/i.test(trimmed)) return true;
    if (/^\(?vetad[oa]\)?\.?$/i.test(trimmed)) return true;
    // Cabeçalhos puros (TÍTULO I, CAPÍTULO II, Seção III, Subseção I, LIVRO I)
    if (/^(T[ÍI]TULO|CAP[ÍI]TULO|SE[ÇC][ÃA]O|SUBSE[ÇC][ÃA]O|LIVRO|PARTE)\s+[IVXLCDM0-9]+/i.test(trimmed) && trimmed.length < 95) {
      return true;
    }
    // Linha toda em CAIXA ALTA curta (título de capítulo)
    if (trimmed.length < 75 && trimmed === trimmed.toUpperCase() && !/^ART\.?/i.test(trimmed)) {
      return true;
    }
    return false;
  }

  /* ---------- Parser Estrutural de Artigos, Parágrafos e Incisos ---------- */
  function parseLegalProvisions(rawText) {
    const cleaned = cleanLegalNoise(rawText);
    if (!cleaned) return [];

    const rawLines = cleaned.split('\n').map(l => l.trim()).filter(Boolean);
    const mergedBlocks = [];

    // Padrões que iniciam um novo dispositivo legal (inclui Súmulas, OJs e Teses Prevalecentes)
    const startPattern = /^(Art\.?\s*\d+[º°oO]?(-[A-Z])?\.?|§\s*\d+[º°oO]?\.?|Par[áa]grafo\s+[úu]nico\.?|S[úu]mula(\s+Vinculante)?\s*n?[º°]?\s*\d+|OJ\s*n?[º°]?\s*\d+|Orienta[çc][ãa]o\s+Jurisprudencial\s*n?[º°]?\s*\d+|Tese\s+(Jur[íi]dica\s+)?Prevalecente\s*n?[º°]?\s*\d+|[IVXLCDM]+\s*[-–—.]\s|[a-z]\)\s)/i;

    for (const line of rawLines) {
      if (isRevokedOrHeading(line)) continue;
      if (startPattern.test(line) || mergedBlocks.length === 0) {
        mergedBlocks.push(line);
      } else {
        // Continuação de linha quebrada de PDF
        mergedBlocks[mergedBlocks.length - 1] += ' ' + line;
      }
    }

    const provisions = [];
    let currentArticle = '';
    let currentCaputLead = '';

    for (const block of mergedBlocks) {
      const text = block.replace(/\s+/g, ' ').trim();
      if (/\(revogad[oa]/i.test(text) || /\(vetad[oa]\)/i.test(text)) continue;

      // 0) Súmula, Súmula Vinculante, OJ ou Tese Prevalecente (TST / STF / STJ / TRT-23)
      const jurMatch = text.match(/^((?:S[úu]mula(?:\s+Vinculante)?|OJ|Orienta[çc][ãa]o\s+Jurisprudencial|Tese\s+(?:Jur[íi]dica\s+)?Prevalecente)\s*n?[º°]?\s*\d+(?:\s*(?:do|da)\s+[A-Z0-9\-]+)?)\s*[.:–—-]?\s*(.+)$/i);
      if (jurMatch) {
        currentArticle = jurMatch[1].trim();
        const body = jurMatch[2].trim();
        currentCaputLead = body.endsWith(':') ? body : '';
        if (body.length >= 28 && !body.endsWith(':')) {
          provisions.push({
            articleRef: currentArticle,
            body: ensureSentence(body),
            literalText: `${currentArticle} — ${body}`
          });
        }
        continue;
      }

      // 1) Artigo (caput)
      const artMatch = text.match(/^Art\.?\s*(\d+(?:-[A-Za-z])?)[º°oO]?\.?\s*[-–—]?\s*(.+)$/i);
      if (artMatch) {
        const artNum = artMatch[1];
        const ord = /^\d+$/.test(artNum) && Number(artNum) <= 9 ? 'º' : '';
        currentArticle = `Art. ${artNum}${ord}`;
        const body = artMatch[2].trim();
        currentCaputLead = body.endsWith(':') ? body : '';

        // Se o caput for apenas um introdutor curto com ":", guarda para compor os incisos
        if (body.endsWith(':') && body.length < 130) {
          continue;
        }
        if (body.length >= 30) {
          provisions.push({
            articleRef: currentArticle,
            body: ensureSentence(body),
            literalText: `${currentArticle}. ${body}`
          });
        }
        continue;
      }

      // 2) Parágrafo (§ 1º ou Parágrafo único)
      const parMatch = text.match(/^(§\s*\d+[º°oO]?|Par[áa]grafo\s+[úu]nico)\.?\s*[-–—]?\s*(.+)$/i);
      if (parMatch) {
        const parLabel = parMatch[1].replace(/\s+/g, ' ').trim();
        const body = parMatch[2].trim();
        const ref = currentArticle ? `${currentArticle}, ${parLabel}` : parLabel;
        currentCaputLead = body.endsWith(':') ? body : currentCaputLead;

        if (body.endsWith(':') && body.length < 130) {
          continue;
        }
        if (body.length >= 28) {
          provisions.push({
            articleRef: ref,
            body: ensureSentence(body),
            literalText: `${ref} — ${body}`
          });
        }
        continue;
      }

      // 3) Inciso romano (I - ..., XI - ...)
      const incMatch = text.match(/^([IVXLCDM]+)\s*[-–—]\s*(.+)$/);
      if (incMatch) {
        const roman = incMatch[1];
        let body = incMatch[2].trim().replace(/;\s*(e|ou)?$/i, '.').replace(/;$/, '.');
        const ref = currentArticle ? `${currentArticle}, ${roman}` : `Inciso ${roman}`;

        // Se o inciso for frase curta dependente do caput terminado em ":", junta com o caput
        let fullStatement = body;
        if (currentCaputLead && body.length < 85 && /^[a-zà-ú]/.test(body)) {
          fullStatement = `${currentCaputLead.replace(/:$/, '')}: ${body}`;
        }

        if (fullStatement.length >= 28) {
          provisions.push({
            articleRef: ref,
            body: ensureSentence(fullStatement),
            literalText: `${ref} — ${fullStatement}`
          });
        }
        continue;
      }

      // 4) Alínea (a) ...)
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
          provisions.push({
            articleRef: ref,
            body: ensureSentence(fullStatement),
            literalText: `${ref} — ${fullStatement}`
          });
        }
        continue;
      }

      // 5) Fallback: texto corrido sem prefixo de artigo
      if (text.length >= 35) {
        // Divide em sentenças longas se o bloco for enorme
        const sentences = text.length > 320
          ? text.split(/(?<=[.;])\s+(?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ])/).filter(s => s.trim().length >= 35)
          : [text];

        sentences.forEach((s, idx) => {
          provisions.push({
            articleRef: currentArticle || `Trecho ${provisions.length + 1}`,
            body: ensureSentence(s.trim()),
            literalText: s.trim()
          });
        });
      }
    }

    return provisions;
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
    if (original === original.toUpperCase() && original.length > 1) {
      return replacement.toUpperCase();
    }
    if (original.charAt(0) === original.charAt(0).toUpperCase()) {
      return replacement.charAt(0).toUpperCase() + replacement.slice(1);
    }
    return replacement.toLowerCase();
  }

  /* ---------- Regras Estratégicas de Pegadinha (Estilo Cespe / Decorando a Lei Seca) ---------- */
  const TRAP_RULES = [
    // === PRIORIDADE 1: Prazos com número + extenso estilo Planalto (ex: "2 (dois) anos") ===
    {
      priority: 1,
      trapType: 'Prazo alterado',
      regex: /\b2\s*\(dois\)\s*anos\b/i,
      replace: '3 (três) anos',
      tip: 'Atenção redobrada aos prazos numéricos da lei seca: a banca alterou o número de anos.'
    },
    {
      priority: 1,
      trapType: 'Prazo alterado',
      regex: /\b3\s*\(tr[êe]s\)\s*anos\b/i,
      replace: '2 (dois) anos',
      tip: 'Pegadinha clássica de prazo: o texto legal estabelece 3 (três) anos.'
    },
    {
      priority: 1,
      trapType: 'Prazo alterado',
      regex: /\b5\s*\(cinco\)\s*anos\b/i,
      replace: '3 (três) anos',
      tip: 'Confira o prazo literal na lei: não são 3 anos, mas 5 (cinco) anos.'
    },
    {
      priority: 1,
      trapType: 'Prazo alterado',
      regex: /\b36\s*\(trinta e seis\)\s*meses\b/i,
      replace: '24 (vinte e quatro) meses',
      tip: 'Pegadinha clássica: o prazo literal é de 36 (trinta e seis) meses (3 anos), não 24 meses.'
    },
    {
      priority: 1,
      trapType: 'Prazo alterado',
      regex: /\b24\s*\(vinte e quatro\)\s*meses\b/i,
      replace: '36 (trinta e seis) meses',
      tip: 'A banca alterou o prazo de meses previsto na literalidade da lei.'
    },
    {
      priority: 1,
      trapType: 'Prazo alterado',
      regex: /\b15\s*\(quinze\)\s*dias\b/i,
      replace: '30 (trinta) dias',
      tip: 'Troca clássica entre 15 e 30 dias — verifique o prazo exato do dispositivo.'
    },
    {
      priority: 1,
      trapType: 'Prazo alterado',
      regex: /\b30\s*\(trinta\)\s*dias\b/i,
      replace: '15 (quinze) dias',
      tip: 'Troca clássica entre 30 e 15 dias — o dispositivo fala em 30 (trinta) dias.'
    },
    {
      priority: 1,
      trapType: 'Prazo alterado',
      regex: /\b60\s*\(sessenta\)\s*dias\b/i,
      replace: '30 (trinta) dias',
      tip: 'Atenção ao prazo: a lei prevê 60 (sessenta) dias, não 30 dias.'
    },
    {
      priority: 1,
      trapType: 'Prazo alterado',
      regex: /\btrinta dias\b/i,
      replace: 'quinze dias',
      tip: 'Pegadinha clássica de prazo: o dispositivo legal prevê trinta dias, não quinze.'
    },
    {
      priority: 1,
      trapType: 'Prazo alterado',
      regex: /\bquinze dias\b/i,
      replace: 'trinta dias',
      tip: 'Pegadinha clássica de prazo: o dispositivo legal prevê quinze dias, não trinta.'
    },
    {
      priority: 1,
      trapType: 'Prazo alterado',
      regex: /\bsessenta dias\b/i,
      replace: 'trinta dias',
      tip: 'Pegadinha de prazo: a literalidade da lei prevê sessenta dias.'
    },
    {
      priority: 1,
      trapType: 'Prazo alterado',
      regex: /\bnoventa dias\b/i,
      replace: 'sessenta dias',
      tip: 'Pegadinha de prazo: a literalidade da lei prevê noventa dias.'
    },
    {
      priority: 1,
      trapType: 'Prazo alterado',
      regex: /\bquarenta e oito horas\b/i,
      replace: 'vinte e quatro horas',
      tip: 'A banca reduziu o prazo de 48 horas para 24 horas.'
    },
    {
      priority: 1,
      trapType: 'Prazo alterado',
      regex: /\bvinte e quatro horas\b/i,
      replace: 'quarenta e oito horas',
      tip: 'A banca dobrou o prazo de 24 horas para 48 horas.'
    },
    {
      priority: 1,
      trapType: 'Prazo alterado',
      regex: /\bdois anos\b/i,
      replace: 'três anos',
      tip: 'Atenção aos prazos em anos na lei seca!'
    },
    {
      priority: 1,
      trapType: 'Prazo alterado',
      regex: /\btr[êe]s anos\b/i,
      replace: 'dois anos',
      tip: 'Atenção aos prazos em anos na lei seca!'
    },
    {
      priority: 1,
      trapType: 'Prazo alterado',
      regex: /\bcinco anos\b/i,
      replace: 'três anos',
      tip: 'A banca alterou o prazo de cinco anos previsto no artigo.'
    },
    {
      priority: 1,
      trapType: 'Prazo alterado',
      regex: /\bdez anos\b/i,
      replace: 'cinco anos',
      tip: 'A banca alterou o prazo de dez anos previsto no artigo.'
    },
    {
      priority: 1,
      trapType: 'Tipo de prazo trocado',
      regex: /\bdias [úu]teis\b/i,
      replace: 'dias corridos',
      tip: 'Fique atento: a lei especifica dias ÚTEIS, não dias corridos.'
    },
    {
      priority: 1,
      trapType: 'Tipo de prazo trocado',
      regex: /\bdias corridos\b/i,
      replace: 'dias úteis',
      tip: 'A lei especifica dias CORRIDOS, não dias úteis.'
    },
    {
      priority: 1,
      trapType: 'Quórum alterado',
      regex: /\btr[êe]s quintos\b/i,
      replace: 'dois terços',
      tip: 'Troca clássica de quórum constitucional: 3/5 (três quintos) ≠ 2/3 (dois terços).'
    },
    {
      priority: 1,
      trapType: 'Quórum alterado',
      regex: /\bdois ter[çc]os\b/i,
      replace: 'maioria absoluta',
      tip: 'Quórum alterado: a lei exige dois terços, não maioria absoluta.'
    },
    {
      priority: 1,
      trapType: 'Quórum alterado',
      regex: /\bmaioria absoluta\b/i,
      replace: 'maioria simples',
      tip: 'Quórum alterado: maioria absoluta ≠ maioria simples (relativa).'
    },
    {
      priority: 1,
      trapType: 'Quórum alterado',
      regex: /\bdois turnos\b/i,
      replace: 'turno único',
      tip: 'O rito legal exige votação em dois turnos, não em turno único.'
    },
    {
      priority: 1,
      trapType: 'Prorrogação alterada',
      regex: /\buma [úu]nica vez\b/i,
      replace: 'sucessivas vezes',
      tip: 'A prorrogação é admitida UMA ÚNICA VEZ, não sucessivamente.'
    },
    {
      priority: 1,
      trapType: 'Prorrogação alterada',
      regex: /\bprorrog[áa]vel uma vez\b/i,
      replace: 'improrrogável',
      tip: 'O dispositivo admite prorrogação por uma vez.'
    },
    {
      priority: 1,
      trapType: 'Etapa / quantidade alterada',
      regex: /\bduas etapas\b/i,
      replace: 'etapa única',
      tip: 'O dispositivo autoriza a realização em duas etapas.'
    },

    // === PRIORIDADE 2: Pegadinhas Jurídicas Clássicas de Termo/Instituto ===
    {
      priority: 2,
      trapType: 'Termo jurídico trocado',
      regex: /\bser[áa] exonerado\b/i,
      replace: 'será demitido',
      tip: 'Pegadinha nº 1 de Direito Administrativo! Exoneração ≠ Demissão (demissão é penalidade disciplinar).'
    },
    {
      priority: 2,
      trapType: 'Termo jurídico trocado',
      regex: /\btornado sem efeito o ato de provimento\b/i,
      replace: 'exonerado de ofício o servidor',
      tip: 'Antes da posse não há exoneração nem demissão: torna-se SEM EFEITO o ato de provimento!'
    },
    {
      priority: 2,
      trapType: 'Termo jurídico trocado',
      regex: /\bmediante procura[çc][ãa]o espec[íi]fica\b/i,
      replace: 'exclusivamente de forma pessoal, vedada procuração',
      tip: 'A posse PODE dar-se mediante procuração específica (já o exercício é personalíssimo!).'
    },
    {
      priority: 2,
      trapType: 'Espécie normativa trocada',
      regex: /\blei complementar\b/i,
      replace: 'lei ordinária',
      tip: 'Clássica de prova: o dispositivo exige LEI COMPLEMENTAR, não lei ordinária.'
    },
    {
      priority: 2,
      trapType: 'Espécie normativa trocada',
      regex: /\blei ordin[áa]ria\b/i,
      replace: 'lei complementar',
      tip: 'O dispositivo menciona lei ordinária, não lei complementar.'
    },
    {
      priority: 2,
      trapType: 'Autoridade trocada',
      regex: /\bordem judicial\b/i,
      replace: 'ordem administrativa',
      tip: 'A reserva de jurisdição exige ORDEM JUDICIAL, não bastando ordem administrativa.'
    },
    {
      priority: 2,
      trapType: 'Autoridade trocada',
      regex: /\bdecis[ãa]o judicial\b/i,
      replace: 'decisão administrativa',
      tip: 'O texto exige decisão judicial, não meramente administrativa.'
    },
    {
      priority: 2,
      trapType: 'Marco temporal trocado',
      regex: /\btr[âa]nsito em julgado\b/i,
      replace: 'decisão de primeira instância',
      tip: 'O texto legal exige expressamente o TRÂNSITO EM JULGADO.'
    },
    {
      priority: 2,
      trapType: 'Exceção invertida',
      regex: /\bindependentemente de autoriza[çc][ãa]o\b/i,
      replace: 'mediante prévia autorização',
      tip: 'Pegadinha clássica: o dispositivo dispensa autorização prévia.'
    },
    {
      priority: 2,
      trapType: 'Exceção invertida',
      regex: /\bindepende(?:m)? de autoriza[çc][ãa]o\b/i,
      replace: 'depende de prévia autorização',
      tip: 'O texto legal afirma que INDEPENDE de autorização.'
    },
    {
      priority: 2,
      trapType: 'Exceção invertida',
      regex: /\bunilateralmente\b/i,
      replace: 'bilateralmente',
      tip: 'Atenção ao advérbio: o texto legal fala em alteração unilateral.'
    },
    {
      priority: 2,
      trapType: 'Competência trocada',
      regex: /\bprivativamente\b/i,
      replace: 'concorrentemente',
      tip: 'Competência privativa ≠ competência concorrente.'
    },
    {
      priority: 2,
      trapType: 'Natureza alterada',
      regex: /\bgratuitamente\b/i,
      replace: 'mediante pagamento de taxa',
      tip: 'O dispositivo garante a gratuidade.'
    },
    {
      priority: 2,
      trapType: 'Natureza alterada',
      regex: /\bimprescrit[íi]ve(?:l|is)\b/i,
      replace: 'prescritível',
      tip: 'Inversão direta de regime jurídico: o dispositivo prevê imprescritibilidade.'
    },
    {
      priority: 2,
      trapType: 'Natureza alterada',
      regex: /\binafian[çc][áa]ve(?:l|is)\b/i,
      replace: 'afiançável',
      tip: 'Inversão direta: o dispositivo estabelece inafiançabilidade.'
    },
    {
      priority: 2,
      trapType: 'Responsabilidade alterada',
      regex: /\bnos casos de dolo ou culpa\b/i,
      replace: 'independentemente de dolo ou culpa',
      tip: 'O texto legal exige a comprovação de dolo ou culpa (responsabilidade subjetiva).'
    },
    {
      priority: 2,
      trapType: 'Garantia omitida',
      regex: /\bampla defesa\b/i,
      replace: 'dispensada a ampla defesa',
      tip: 'A lei assegura expressamente a ampla defesa.'
    },
    {
      priority: 2,
      trapType: 'Exceção invertida',
      regex: /\bsem preju[íi]zo\b/i,
      replace: 'com prejuízo',
      tip: 'Inversão da expressão "sem prejuízo" para "com prejuízo".'
    },
    {
      priority: 2,
      trapType: 'Restrição alterada',
      regex: /\bressalvadas as hip[óo]teses\b/i,
      replace: 'vedadas quaisquer hipóteses',
      tip: 'A banca eliminou a ressalva expressamente prevista no dispositivo.'
    },
    {
      priority: 2,
      trapType: 'Restrição alterada',
      regex: /\bressalvados os casos\b/i,
      replace: 'sem exceção de quaisquer casos',
      tip: 'A banca transformou uma regra com ressalvas em regra absoluta.'
    },
    {
      priority: 2,
      trapType: 'Restrição alterada',
      regex: /\bressalvados os atos\b/i,
      replace: 'inclusive quanto aos atos',
      tip: 'A banca inverteu a ressalva prevista no final do dispositivo.'
    },

    // === PRIORIDADE 3: Deônticos (Vedado / Obrigatório / Deverá / Poderá) ===
    {
      priority: 3,
      trapType: 'Deôntico invertido',
      regex: /\b[ée] vedad([oa])\b/i,
      replace: (m, g) => `é permitid${g}`,
      tip: 'Inversão clássica de lei seca: onde a lei VEDA, a questão diz que PERMITE.'
    },
    {
      priority: 3,
      trapType: 'Deôntico invertido',
      regex: /\bs[ãa]o vedad([oa])s\b/i,
      replace: (m, g) => `são permitid${g}s`,
      tip: 'Inversão de vedação para permissão.'
    },
    {
      priority: 3,
      trapType: 'Deôntico invertido',
      regex: /\b[ée] proibid([oa])\b/i,
      replace: (m, g) => `é permitid${g}`,
      tip: 'Inversão clássica: o dispositivo proíbe a conduta.'
    },
    {
      priority: 3,
      trapType: 'Deôntico invertido',
      regex: /\b[ée] obrigat[óo]ri([oa])\b/i,
      replace: (m, g) => `é facultativ${g}`,
      tip: 'Obrigatório ≠ Facultativo — troca muito frequente em provas de Certo/Errado.'
    },
    {
      priority: 3,
      trapType: 'Deôntico invertido',
      regex: /\b[ée] facultativ([oa])\b/i,
      replace: (m, g) => `é obrigatóri${g}`,
      tip: 'Facultativo ≠ Obrigatório — atenção ao verbo/adjetivo deôntico.'
    },
    {
      priority: 3,
      trapType: 'Deôntico invertido',
      regex: /\bn[ãa]o poder[ãa]o\b/i,
      replace: 'poderão livremente',
      tip: 'A questão retirou a proibição ("não poderão") prevista no texto legal.'
    },
    {
      priority: 3,
      trapType: 'Deôntico invertido',
      regex: /\bn[ãa]o poder[áa]\b/i,
      replace: 'poderá',
      tip: 'A questão suprimiu o "não", transformando uma vedação em permissão.'
    },
    {
      priority: 3,
      trapType: 'Deôntico invertido',
      regex: /\bpower_unused\b/,
      replace: ''
    },
    {
      priority: 3,
      trapType: 'Deôntico invertido',
      regex: /\bpodendo ser\b/i,
      replace: 'devendo obrigatoriamente ser',
      tip: 'A banca transformou uma faculdade ("podendo ser") em obrigação.'
    },
    {
      priority: 3,
      trapType: 'Deôntico invertido',
      regex: /\bpoder[áa]\b/i,
      replace: 'não poderá',
      tip: 'Inversão de permissão ("poderá") para proibição ("não poderá").'
    },
    {
      priority: 3,
      trapType: 'Deôntico invertido',
      regex: /\bdever[áa]\b/i,
      replace: 'não precisará',
      tip: 'A lei estabelece um dever ("deverá"), não uma dispensa.'
    },
    {
      priority: 3,
      trapType: 'Deôntico invertido',
      regex: /\bdever[ãa]o\b/i,
      replace: 'não precisarão',
      tip: 'A lei estabelece um dever ("deverão"), não uma faculdade.'
    },
    {
      priority: 3,
      trapType: 'Restrição invertida',
      regex: /\bsomente\b/i,
      replace: 'preferencialmente, mas não exclusivamente',
      tip: 'A banca flexibilizou uma restrição exclusiva ("somente") prevista na lei.'
    },
    {
      priority: 3,
      trapType: 'Restrição invertida',
      regex: /\bapenas\b/i,
      replace: 'preferencialmente',
      tip: 'O texto legal é restritivo ("apenas").'
    },
    {
      priority: 3,
      trapType: 'Restrição invertida',
      regex: /\bexclusivamente\b/i,
      replace: 'preferencialmente',
      tip: 'Exclusivamente ≠ preferencialmente.'
    },
    {
      priority: 3,
      trapType: 'Momento trocado',
      regex: /\bpr[ée]vi([oa])\b/i,
      replace: 'posterior',
      tip: 'Troca de momento: o dispositivo exige caráter PRÉVIO, não posterior.'
    },
    {
      priority: 3,
      trapType: 'Momento trocado',
      regex: /\bposterior\b/i,
      replace: 'prévio',
      tip: 'Troca de momento: o texto legal fala em caráter posterior.'
    },
    {
      priority: 3,
      trapType: 'Termo alterado',
      regex: /\befetivo desempenho\b/i,
      replace: 'ato formal de nomeação',
      tip: 'Exercício é o EFETIVO DESEMPENHO das atribuições do cargo — não confunda com nomeação ou posse!'
    },

    // === PRIORIDADE 4: Inversão de Negação (Fallback Inteligente) ===
    {
      priority: 4,
      trapType: 'Negação invertida',
      regex: /\bn[ãa]o ser[áa]\b/i,
      replace: 'será',
      tip: 'A questão eliminou o "não", invertendo totalmente o sentido da norma.'
    },
    {
      priority: 4,
      trapType: 'Negação invertida',
      regex: /\bn[ãa]o ser[ãa]o\b/i,
      replace: 'serão',
      tip: 'A questão eliminou o "não", invertendo o sentido da norma.'
    },
    {
      priority: 4,
      trapType: 'Negação invertida',
      regex: /\bn[ãa]o se aplica\b/i,
      replace: 'aplica-se integralmente',
      tip: 'O dispositivo expressamente afasta a aplicação ("não se aplica").'
    },
    {
      priority: 4,
      trapType: 'Negação invertida',
      regex: /\bn[ãa]o pode\b/i,
      replace: 'pode livremente',
      tip: 'A questão suprimiu a vedação prevista no texto legal.'
    },
    {
      priority: 4,
      trapType: 'Negação invertida',
      regex: /\bser[áa]\b/i,
      replace: 'não será',
      tip: 'Inversão direta pela inclusão de "não" — releia a literalidade do dispositivo.'
    },
    {
      priority: 4,
      trapType: 'Negação invertida',
      regex: /\bser[ãa]o\b/i,
      replace: 'não serão',
      tip: 'Inversão direta pela inclusão de "não" — releia a literalidade do dispositivo.'
    },
    {
      priority: 4,
      trapType: 'Negação invertida',
      regex: /\bficar[áa]\b/i,
      replace: 'não ficará',
      tip: 'Inversão direta pela inclusão de "não".'
    },
    {
      priority: 4,
      trapType: 'Negação invertida',
      regex: /\b[ée] assegurad([oa])\b/i,
      replace: (m, g) => `não é assegurad${g}`,
      tip: 'A banca negou um direito expressamente assegurado na lei.'
    },
    {
      priority: 4,
      trapType: 'Negação invertida',
      regex: /\bconstitui\b/i,
      replace: 'não constitui',
      tip: 'Inversão direta pela inserção da negativa "não".'
    }
  ].filter(r => r.replace !== '');

  /**
   * Tenta aplicar a melhor pegadinha jurídica possível em um dispositivo.
   * Retorna null se nenhuma regra se encaixar com qualidade.
   */
  function createTrapMutation(body) {
    // Agrupa por prioridade e testa da prioridade 1 (mais específica) até 4
    for (let prio = 1; prio <= 4; prio++) {
      const candidates = TRAP_RULES.filter(r => r.priority === prio);
      const matches = [];

      for (const rule of candidates) {
        const m = body.match(rule.regex);
        if (m) {
          matches.push({ rule, match: m });
        }
      }

      if (matches.length > 0) {
        // Escolhe aleatoriamente entre os melhores matches da mesma prioridade para variedade
        const chosen = matches[Math.floor(Math.random() * matches.length)];
        const originalText = chosen.match[0];
        let replacementText;
        if (typeof chosen.rule.replace === 'function') {
          replacementText = chosen.rule.replace(...chosen.match);
        } else {
          replacementText = chosen.rule.replace;
        }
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

  /**
   * Gera um conjunto balanceado de questões de Certo/Errado a partir de texto colado.
   * @param {string} rawText
   * @param {Object} options { lawName, metaId, trapRatio (0.5 | 0.7 | 1.0) }
   */
  function generateQuestionsFromText(rawText, options) {
    const opts = options || {};
    const lawName = (opts.lawName || 'Lei Personalizada').trim();
    const discipline = (opts.discipline || 'Erros do TEC').trim();
    const sourceType = (opts.sourceType || 'Lei Seca').trim();
    const sourceUrl = (opts.sourceUrl || '').trim();
    const metaId = opts.metaId || `custom-${Date.now()}`;
    const trapRatio = typeof opts.trapRatio === 'number' ? opts.trapRatio : 0.55;

    const provisions = parseLegalProvisions(rawText);
    if (provisions.length === 0) return [];

    // Embaralha índices para decidir quais viram ERRADO (pegadinha) e quais ficam CERTO (literal)
    const indices = provisions.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }

    const targetTraps = Math.max(1, Math.round(provisions.length * trapRatio));
    const trapSet = new Set(indices.slice(0, targetTraps));
    const stamp = Date.now().toString(36);

    const questions = provisions.map((prov, idx) => {
      const wantTrap = trapSet.has(idx);
      if (wantTrap) {
        const mutated = createTrapMutation(prov.body);
        if (mutated) {
          return {
            id: `gen-${stamp}-${idx}`,
            metaId,
            law: lawName,
            discipline,
            sourceType,
            sourceUrl,
            articleRef: prov.articleRef,
            statement: mutated.statement,
            answer: false,
            trapType: mutated.trapType,
            wrongSnippet: mutated.wrongSnippet,
            correctSnippet: mutated.correctSnippet,
            literalText: prov.literalText,
            tip: mutated.tip,
            isGenerated: true
          };
        }
      }

      // Questão CERTA (literalidade exata do artigo)
      return {
        id: `gen-${stamp}-${idx}`,
        metaId,
        law: lawName,
        discipline,
        sourceType,
        sourceUrl,
        articleRef: prov.articleRef,
        statement: prov.body,
        answer: true,
        trapType: 'Literalidade correta',
        wrongSnippet: '',
        correctSnippet: '',
        literalText: prov.literalText,
        tip: 'Assertiva fiel à letra da lei/jurisprudência colada da fonte oficial.',
        isGenerated: true
      };
    });

    return questions;
  }

  /**
   * Prévia rápida (sem gerar IDs definitivos) para mostrar ao vivo enquanto o usuário cola o texto.
   */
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
   * Expande o banco de questões de um conjunto de dispositivos oficiais criando
   * variações extras de Certo/Errado exclusivamente a partir do literalText oficial.
   * Nunca inventa conteúdo fora do texto literal da lei/súmula.
   */
  function expandBankVariants(baseQuestions, targetMetaId, labelLaw) {
    const extras = [];
    const seenStmts = new Set(baseQuestions.map(q => (q.statement || '').toLowerCase().trim()));

    baseQuestions.forEach((q, idx) => {
      if (!q.literalText || q.literalText.length < 35) return;
      // Remove prefixo "Art. X -" / "CF/88, Art. X -" para obter a frase limpa
      const cleanBody = q.literalText
        .replace(/^[^.:—-]+(?:Art\.?|Súmula|OJ|SV|Tema|Lei|CF\/88|CLT|CPC|CC|LINDB|Resolu[çc][ãa]o)[^.:—-]*[.:—-]\s*/i, '')
        .trim();
      if (cleanBody.length < 32) return;

      // Se a original era CERTO, gera uma pegadinha (ERRADO) sobre a mesma literalidade oficial
      // Se a original era ERRADO, gera a versão fiel (CERTO) da literalidade oficial
      if (q.answer === true) {
        const mutated = createTrapMutation(ensureSentence(cleanBody));
        if (mutated && !seenStmts.has(mutated.statement.toLowerCase().trim())) {
          seenStmts.add(mutated.statement.toLowerCase().trim());
          extras.push({
            id: `var-e-${q.id}-${idx}`,
            metaId: targetMetaId || q.metaId,
            law: labelLaw || q.law,
            block: q.block,
            discipline: q.discipline,
            sourceType: q.sourceType || 'Lei Seca',
            sourceUrl: q.sourceUrl || '',
            articleRef: q.articleRef,
            statement: mutated.statement,
            answer: false,
            trapType: `${mutated.trapType} (Variação)`,
            wrongSnippet: mutated.wrongSnippet,
            correctSnippet: mutated.correctSnippet,
            literalText: q.literalText,
            tip: mutated.tip || q.tip,
            isGenerated: true
          });
        }
      } else {
        const literalStmt = ensureSentence(cleanBody);
        if (!seenStmts.has(literalStmt.toLowerCase().trim())) {
          seenStmts.add(literalStmt.toLowerCase().trim());
          extras.push({
            id: `var-c-${q.id}-${idx}`,
            metaId: targetMetaId || q.metaId,
            law: labelLaw || q.law,
            block: q.block,
            discipline: q.discipline,
            sourceType: q.sourceType || 'Lei Seca',
            sourceUrl: q.sourceUrl || '',
            articleRef: q.articleRef,
            statement: literalStmt,
            answer: true,
            trapType: 'Literalidade correta (Variação)',
            wrongSnippet: '',
            correctSnippet: q.correctSnippet || '',
            literalText: q.literalText,
            tip: q.tip || 'Assertiva fiel à letra oficial do dispositivo.',
            isGenerated: true
          });
        }
      }
    });

    return extras;
  }

  global.LeiSeca = global.LeiSeca || {};
  global.LeiSeca.Generator = {
    cleanLegalNoise,
    parseLegalProvisions,
    createTrapMutation,
    generateQuestionsFromText,
    analyzeLegalText,
    expandBankVariants
  };
})(window);
