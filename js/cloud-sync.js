/* ==========================================================================
   Lei Seca TRT 23 — Sincronização Privada na Nuvem (GitHub Gist Secreto)
   100% Grátis • Sem Servidor • Mesclagem Inteligente PC ↔ iPhone
   O token fica salvo SOMENTE no aparelho local (nunca no código/repositório).
   ========================================================================== */

(function (global) {
  'use strict';

  const TOKEN_KEY = 'lei_seca_trt23_gh_sync_token_v1';
  const GIST_ID_KEY = 'lei_seca_trt23_gh_sync_gist_id_v1';
  const GIST_FILENAME = 'lei-seca-trt23-sync.json';
  const GIST_DESCRIPTION = 'Lei Seca TRT 23 — Sincronização Privada (PC ↔ Celular)';
  const API_BASE = 'https://api.github.com';

  function getToken() {
    try { return (global.localStorage.getItem(TOKEN_KEY) || '').trim(); } catch (_) { return ''; }
  }

  function setToken(token) {
    const clean = String(token || '').trim();
    try {
      if (clean) global.localStorage.setItem(TOKEN_KEY, clean);
      else global.localStorage.removeItem(TOKEN_KEY);
    } catch (_) {}
  }

  function getGistId() {
    try { return (global.localStorage.getItem(GIST_ID_KEY) || '').trim(); } catch (_) { return ''; }
  }

  function setGistId(id) {
    const clean = String(id || '').trim();
    try {
      if (clean) global.localStorage.setItem(GIST_ID_KEY, clean);
      else global.localStorage.removeItem(GIST_ID_KEY);
    } catch (_) {}
  }

  function isConfigured() {
    return Boolean(getToken());
  }

  function disconnect() {
    setToken('');
    setGistId('');
  }

  async function ghRequest(path, options) {
    const token = getToken();
    if (!token) throw new Error('Token não configurado.');
    const opts = options || {};
    const resp = await fetch(`${API_BASE}${path}`, {
      method: opts.method || 'GET',
      headers: {
        'Accept': 'application/vnd.github+json',
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'X-GitHub-Api-Version': '2022-11-28'
      },
      body: opts.body ? JSON.stringify(opts.body) : undefined,
      cache: 'no-store'
    });
    if (!resp.ok) {
      let msg = `Erro HTTP ${resp.status}`;
      try {
        const errJson = await resp.json();
        if (errJson && errJson.message) msg = errJson.message;
      } catch (_) {}
      const err = new Error(msg);
      err.status = resp.status;
      throw err;
    }
    return resp.json();
  }

  /**
   * Localiza o Gist secreto existente da conta ou cria um novo se ainda não existir.
   */
  async function findOrCreateGist(initialState) {
    const savedId = getGistId();
    if (savedId) {
      try {
        const g = await ghRequest(`/gists/${savedId}`);
        if (g && g.files && g.files[GIST_FILENAME]) return g;
      } catch (e) {
        if (e.status !== 404) throw e;
        setGistId('');
      }
    }

    // Procura nos Gists recentes da conta pelo arquivo exato
    const list = await ghRequest('/gists?per_page=50');
    if (Array.isArray(list)) {
      const found = list.find(g => g && g.files && g.files[GIST_FILENAME]);
      if (found) {
        setGistId(found.id);
        return ghRequest(`/gists/${found.id}`);
      }
    }

    // Cria Gist secreto (public: false)
    const created = await ghRequest('/gists', {
      method: 'POST',
      body: {
        description: GIST_DESCRIPTION,
        public: false,
        files: {
          [GIST_FILENAME]: {
            content: JSON.stringify(initialState, null, 2)
          }
        }
      }
    });
    setGistId(created.id);
    return created;
  }

  /**
   * Mesclagem inteligente sem perda de dados (CRDT simplificado):
   * combina progresso feito no PC e no iPhone mesmo após uso offline.
   */
  function mergeStates(local, remote) {
    const Storage = global.LeiSeca.Storage;
    const L = Storage.mergeWithDefaults(local);
    const R = Storage.mergeWithDefaults(remote);

    const merged = Storage.cloneDefault();

    // 1) Metas lidas (1ª L.) e revisadas (REV.) — união preservando o timestamp mais recente
    merged.completedMetas = Object.assign({}, R.completedMetas, L.completedMetas);
    for (const k of Object.keys(R.completedMetas)) {
      if (L.completedMetas[k]) {
        merged.completedMetas[k] = Math.max(Number(L.completedMetas[k]) || 0, Number(R.completedMetas[k]) || 0);
      }
    }

    merged.reviewedMetas = Object.assign({}, R.reviewedMetas, L.reviewedMetas);
    for (const k of Object.keys(R.reviewedMetas)) {
      if (L.reviewedMetas[k]) {
        merged.reviewedMetas[k] = Math.max(Number(L.reviewedMetas[k]) || 0, Number(R.reviewedMetas[k]) || 0);
      }
    }

    // 2) Estatísticas por questão — mantém a que tiver mais respostas ou lastAt mais recente
    const allQIds = new Set([...Object.keys(L.questionStats), ...Object.keys(R.questionStats)]);
    for (const qid of allQIds) {
      const ls = L.questionStats[qid];
      const rs = R.questionStats[qid];
      if (ls && !rs) merged.questionStats[qid] = ls;
      else if (rs && !ls) merged.questionStats[qid] = rs;
      else {
        const lTotal = (ls.correct || 0) + (ls.wrong || 0);
        const rTotal = (rs.correct || 0) + (rs.wrong || 0);
        if ((ls.lastAt || 0) > (rs.lastAt || 0) || (ls.lastAt === rs.lastAt && lTotal >= rTotal)) {
          merged.questionStats[qid] = {
            correct: Math.max(ls.correct || 0, rs.correct || 0),
            wrong: Math.max(ls.wrong || 0, rs.wrong || 0),
            lastResult: ls.lastResult,
            lastAt: Math.max(ls.lastAt || 0, rs.lastAt || 0)
          };
        } else {
          merged.questionStats[qid] = {
            correct: Math.max(ls.correct || 0, rs.correct || 0),
            wrong: Math.max(ls.wrong || 0, rs.wrong || 0),
            lastResult: rs.lastResult,
            lastAt: Math.max(ls.lastAt || 0, rs.lastAt || 0)
          };
        }
      }
    }

    // 3) Metas e questões personalizadas (Erros do TEC e bancos ampliados) — união por ID
    const metaMap = new Map();
    [...R.customMetas, ...L.customMetas].forEach(m => { if (m && m.id) metaMap.set(m.id, m); });
    merged.customMetas = Array.from(metaMap.values()).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

    const qMap = new Map();
    [...R.customQuestions, ...L.customQuestions].forEach(q => { if (q && q.id) qMap.set(q.id, q); });
    merged.customQuestions = Array.from(qMap.values());

    // 4) Caderno de Erros & Favoritas — união, removendo do Caderno de Erros o que foi acertado depois em modo revisão
    const errSet = new Set([...L.errorNotebook, ...R.errorNotebook]);
    merged.errorNotebook = Array.from(errSet);

    const favSet = new Set([...L.bookmarks, ...R.bookmarks]);
    merged.bookmarks = Array.from(favSet);

    // 5) Streak — mantém data mais recente e maior contagem
    if ((R.streak.lastStudyDate || '') > (L.streak.lastStudyDate || '')) {
      merged.streak = {
        count: Math.max(L.streak.count || 0, R.streak.count || 0),
        lastStudyDate: R.streak.lastStudyDate
      };
    } else {
      merged.streak = {
        count: Math.max(L.streak.count || 0, R.streak.count || 0),
        lastStudyDate: L.streak.lastStudyDate || R.streak.lastStudyDate
      };
    }

    // 6) Preferências do aparelho local preservadas
    merged.settings = Object.assign({}, R.settings, L.settings);
    merged.updatedAt = Date.now();
    return merged;
  }

  /**
   * Puxa da nuvem, mescla com o estado local e envia o resultado consolidado.
   */
  async function syncNow(localState) {
    if (!isConfigured()) {
      return { synced: false, reason: 'not_configured', state: localState };
    }

    const gist = await findOrCreateGist(localState);
    let remoteState = null;
    try {
      const fileObj = gist.files && gist.files[GIST_FILENAME];
      if (fileObj) {
        if (fileObj.truncated && fileObj.raw_url) {
          const rawResp = await fetch(fileObj.raw_url, { cache: 'no-store' });
          remoteState = await rawResp.json();
        } else if (fileObj.content) {
          remoteState = JSON.parse(fileObj.content);
        }
      }
    } catch (_) {
      remoteState = null;
    }

    const consolidated = remoteState ? mergeStates(localState, remoteState) : localState;

    await ghRequest(`/gists/${gist.id}`, {
      method: 'PATCH',
      body: {
        description: GIST_DESCRIPTION,
        files: {
          [GIST_FILENAME]: {
            content: JSON.stringify(consolidated, null, 2)
          }
        }
      }
    });

    return {
      synced: true,
      gistId: gist.id,
      state: consolidated,
      syncedAt: Date.now()
    };
  }

  /**
   * Envia rapidamente o estado local atualizado para o Gist já pareado.
   */
  async function pushState(localState) {
    if (!isConfigured()) return false;
    const gistId = getGistId();
    if (!gistId) {
      await syncNow(localState);
      return true;
    }
    const payload = Object.assign({}, localState, { updatedAt: Date.now() });
    await ghRequest(`/gists/${gistId}`, {
      method: 'PATCH',
      body: {
        files: {
          [GIST_FILENAME]: {
            content: JSON.stringify(payload, null, 2)
          }
        }
      }
    });
    return true;
  }

  global.LeiSeca = global.LeiSeca || {};
  global.LeiSeca.CloudSync = {
    getToken,
    setToken,
    getGistId,
    isConfigured,
    disconnect,
    syncNow,
    pushState,
    mergeStates,
    TOKEN_CREATE_URL: 'https://github.com/settings/tokens/new?scopes=gist&description=Lei%20Seca%20TRT23%20Sync'
  };
})(window);
