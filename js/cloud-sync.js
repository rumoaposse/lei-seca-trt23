/* ==========================================================================
   Lei Seca TRT 23 — Sincronização Privada na Nuvem (GitHub Gist Secreto)
   v2: Cache-buster anti-Safari, merge com desmarcação (tombstones) e pull+merge antes de push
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
    const method = (opts.method || 'GET').toUpperCase();

    // Cache-buster obrigatório em GET para o Safari iOS nunca devolver resposta antiga do Gist
    let finalPath = path;
    if (method === 'GET') {
      finalPath += (path.includes('?') ? '&' : '?') + `_t=${Date.now()}`;
    }

    const headers = {
      'Accept': 'application/vnd.github+json',
      'Authorization': `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28'
    };
    if (opts.body) {
      headers['Content-Type'] = 'application/json';
    }

    const resp = await fetch(`${API_BASE}${finalPath}`, {
      method,
      headers,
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

    const list = await ghRequest('/gists?per_page=50');
    if (Array.isArray(list)) {
      // Ordena pelo mais recentemente atualizado para garantir o mesmo Gist em todos os aparelhos
      const matches = list
        .filter(g => g && g.files && g.files[GIST_FILENAME])
        .sort((a, b) => new Date(b.updated_at || 0) - new Date(a.updated_at || 0));
      if (matches.length > 0) {
        setGistId(matches[0].id);
        return ghRequest(`/gists/${matches[0].id}`);
      }
    }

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

  function mergeTimestampFlags(localOn, localOff, remoteOn, remoteOff) {
    const allIds = new Set([
      ...Object.keys(localOn || {}),
      ...Object.keys(localOff || {}),
      ...Object.keys(remoteOn || {}),
      ...Object.keys(remoteOff || {})
    ]);
    const outOn = {};
    const outOff = {};
    for (const id of allIds) {
      const onTs = Math.max(Number(localOn[id]) || 0, Number(remoteOn[id]) || 0);
      const offTs = Math.max(Number(localOff[id]) || 0, Number(remoteOff[id]) || 0);
      if (onTs >= offTs && onTs > 0) {
        outOn[id] = onTs;
      } else if (offTs > 0) {
        outOff[id] = offTs;
      }
    }
    return { on: outOn, off: outOff };
  }

  function mergeStates(local, remote) {
    const Storage = global.LeiSeca.Storage;
    const L = Storage.mergeWithDefaults(local);
    const R = Storage.mergeWithDefaults(remote);
    const merged = Storage.cloneDefault();

    // 1) Metas 1ª L. e REV. com suporte a marcação E desmarcação (último clique vence!)
    const readRes = mergeTimestampFlags(L.completedMetas, L.uncompletedMetas, R.completedMetas, R.uncompletedMetas);
    merged.completedMetas = readRes.on;
    merged.uncompletedMetas = readRes.off;

    const revRes = mergeTimestampFlags(L.reviewedMetas, L.unreviewedMetas, R.reviewedMetas, R.unreviewedMetas);
    merged.reviewedMetas = revRes.on;
    merged.unreviewedMetas = revRes.off;

    // 2) Estatísticas por questão
    const allQIds = new Set([...Object.keys(L.questionStats), ...Object.keys(R.questionStats)]);
    for (const qid of allQIds) {
      const ls = L.questionStats[qid];
      const rs = R.questionStats[qid];
      if (ls && !rs) merged.questionStats[qid] = ls;
      else if (rs && !ls) merged.questionStats[qid] = rs;
      else {
        const useLocal = (ls.lastAt || 0) >= (rs.lastAt || 0);
        const winner = useLocal ? ls : rs;
        merged.questionStats[qid] = {
          correct: Math.max(ls.correct || 0, rs.correct || 0),
          wrong: Math.max(ls.wrong || 0, rs.wrong || 0),
          streak: typeof winner.streak === 'number' ? winner.streak : (winner.lastResult ? 1 : 0),
          intervalDays: typeof winner.intervalDays === 'number' ? winner.intervalDays : (winner.lastResult ? 3 : 1),
          nextReviewAt: Number(winner.nextReviewAt) || 0,
          lastResult: winner.lastResult,
          lastAt: Math.max(ls.lastAt || 0, rs.lastAt || 0)
        };
      }
    }

    // 3) Metas e questões personalizadas (Erros do TEC e bancos ampliados)
    const metaMap = new Map();
    [...R.customMetas, ...L.customMetas].forEach(m => { if (m && m.id) metaMap.set(m.id, m); });
    merged.customMetas = Array.from(metaMap.values()).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

    const qMap = new Map();
    [...R.customQuestions, ...L.customQuestions].forEach(q => { if (q && q.id) qMap.set(q.id, q); });
    merged.customQuestions = Array.from(qMap.values());

    // 4) Caderno de Erros e Favoritas
    merged.errorNotebook = Array.from(new Set([...L.errorNotebook, ...R.errorNotebook]));
    merged.bookmarks = Array.from(new Set([...L.bookmarks, ...R.bookmarks]));

    // 4.5) Sessão de treino ativa (mantém a mais recentemente atualizada entre PC e iPhone)
    const lSessTs = (L.activeSession && Number(L.activeSession.updatedAt)) || 0;
    const rSessTs = (R.activeSession && Number(R.activeSession.updatedAt)) || 0;
    if (lSessTs === 0 && rSessTs === 0) {
      merged.activeSession = null;
    } else if (lSessTs >= rSessTs) {
      merged.activeSession = L.activeSession;
    } else {
      merged.activeSession = R.activeSession;
    }

    // 5) Streak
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

    merged.settings = Object.assign({}, R.settings, L.settings);
    merged.updatedAt = Date.now();
    return merged;
  }

  let syncInFlight = null;

  /**
   * Sempre faz Pull -> Merge -> Push (se houver diferença ou forcePush=true).
   * Evita sobrescrever dados do outro aparelho!
   */
  async function syncNow(localState, options) {
    if (!isConfigured()) {
      return { synced: false, reason: 'not_configured', state: localState };
    }
    if (syncInFlight) return syncInFlight;

    const opts = options || {};
    const shouldPush = opts.push !== false;

    syncInFlight = (async () => {
      const gist = await findOrCreateGist(localState);
      let remoteState = null;
      let rawRemoteText = '';
      try {
        const fileObj = gist.files && gist.files[GIST_FILENAME];
        if (fileObj) {
          if (fileObj.truncated && fileObj.raw_url) {
            const rawResp = await fetch(`${fileObj.raw_url}?_t=${Date.now()}`, { cache: 'no-store' });
            rawRemoteText = await rawResp.text();
            remoteState = JSON.parse(rawRemoteText);
          } else if (fileObj.content) {
            rawRemoteText = fileObj.content;
            remoteState = JSON.parse(fileObj.content);
          }
        }
      } catch (_) {
        remoteState = null;
      }

      const consolidated = remoteState ? mergeStates(localState, remoteState) : localState;

      // Compara sem updatedAt para evitar PATCH desnecessário em polling periódico
      const stripMeta = (obj) => {
        if (!obj) return '';
        const copy = Object.assign({}, obj);
        delete copy.updatedAt;
        return JSON.stringify(copy);
      };

      const changedFromRemote = !remoteState || stripMeta(consolidated) !== stripMeta(remoteState);

      if (shouldPush && changedFromRemote) {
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
      }

      return {
        synced: true,
        gistId: gist.id,
        state: consolidated,
        changedLocal: stripMeta(consolidated) !== stripMeta(localState),
        syncedAt: Date.now()
      };
    })();

    try {
      return await syncInFlight;
    } finally {
      syncInFlight = null;
    }
  }

  async function pushState(localState) {
    // Nunca faz PATCH cego: sempre mescla com o remoto antes de enviar!
    return syncNow(localState, { push: true });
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
