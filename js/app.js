/* ==========================================================================
   Lei Seca TRT 23 (Edital 01/2026 • 140 Metas • AJAJ + TJAA)
   Controlador Principal: 10 Blocos, 1ª L./REV., Banco Expansível e Erros TEC Automático
   ========================================================================== */

(function (global) {
  'use strict';

  const {
    PLAN_140_METAS = [],
    BLOCKS = [],
    BANK_BLOCO1 = [],
    BANK_BLOCOS2A5 = [],
    BANK_BLOCOS6A10 = [],
    BANK_FCC_HARD = [],
    TEC_PRIORITY_METAS = [],
    TEC_PRIORITY_QUESTIONS = [],
    BANK_EXPANSION_FCC = [],
    OFFICIAL_URLS = {},
    EXAM_DATE_ISO = '2027-05-16',
    Generator,
    Storage,
    CloudSync
  } = global.LeiSeca;

  const BUILTIN_METAS = PLAN_140_METAS;
  // Prioriza o pacote FCC Nível Superior, os 6 assuntos críticos do TEC e a Grande Expansão
  const BUILTIN_BASE_QUESTIONS = [
    ...TEC_PRIORITY_QUESTIONS,
    ...BANK_FCC_HARD,
    ...BANK_EXPANSION_FCC,
    ...BANK_BLOCO1,
    ...BANK_BLOCOS2A5,
    ...BANK_BLOCOS6A10
  ];

  const SAMPLE_TEC_TEXT = `Súmula nº 366 do TST. Não serão descontadas nem computadas como jornada extraordinária as variações de horário do registro de ponto não excedentes de cinco minutos, observado o limite máximo de dez minutos diários. Se ultrapassado esse limite, será considerada como extra a totalidade do tempo que exceder a jornada normal.

Art. 134, § 3º É vedado o início das férias no período de dois dias que antecede feriado ou dia de repouso semanal remunerado.

Art. 775. Os prazos estabelecidos neste Título serão contados em dias úteis, com exclusão do dia do começo e inclusão do dia do vencimento.`;

  const FALLBACK_RADAR = {
    lastCheckedAt: new Date().toISOString(),
    monitoredSources: [
      { id: 'cf88', name: 'Constituição Federal (CF/88)', category: 'Legislação', url: OFFICIAL_URLS.cf, status: 'ok', changed: false },
      { id: 'clt', name: 'CLT — Decreto-Lei nº 5.452/1942', category: 'Legislação', url: OFFICIAL_URLS.clt, status: 'ok', changed: false },
      { id: 'lei8112', name: 'Lei nº 8.112/1990 (Servidores)', category: 'Legislação', url: OFFICIAL_URLS.l8112, status: 'ok', changed: false },
      { id: 'lei9784', name: 'Lei nº 9.784/1999 (Proc. Adm.)', category: 'Legislação', url: OFFICIAL_URLS.l9784, status: 'ok', changed: false },
      { id: 'lei14133', name: 'Lei nº 14.133/2021 (Licitações)', category: 'Legislação', url: OFFICIAL_URLS.l14133, status: 'ok', changed: false },
      { id: 'lei8429', name: 'Lei nº 8.429/1992 (Improbidade)', category: 'Legislação', url: OFFICIAL_URLS.lia, status: 'ok', changed: false },
      { id: 'cpc', name: 'CPC/2015', category: 'Legislação', url: OFFICIAL_URLS.cpc, status: 'ok', changed: false },
      { id: 'cc', name: 'Código Civil/2002', category: 'Legislação', url: OFFICIAL_URLS.cc, status: 'ok', changed: false },
      { id: 'tst-sumulas', name: 'TST — Súmulas e OJs', category: 'Jurisprudência', url: OFFICIAL_URLS.tstSum, status: 'ok', changed: false },
      { id: 'trt23-sumulas', name: 'TRT-23 — Súmulas e Regimento', category: 'Jurisprudência TRT-23', url: OFFICIAL_URLS.trt23, status: 'ok', changed: false },
      { id: 'stf-sv', name: 'STF — Súmulas Vinculantes', category: 'Jurisprudência', url: OFFICIAL_URLS.stfSv, status: 'ok', changed: false },
      { id: 'stj-sumulas', name: 'STJ — Súmulas Oficiais', category: 'Jurisprudência', url: OFFICIAL_URLS.stjSum, status: 'ok', changed: false }
    ],
    alerts: [
      {
        date: '2023-10-04',
        type: 'Legislação',
        sourceName: 'CF/88 — EC nº 131/2023',
        summary: 'Alterou o Art. 12, § 4º da CF/88 (Perda da nacionalidade exige pedido expresso, ressalvada apatridia). Atualizada no Dia 003.',
        url: OFFICIAL_URLS.cf
      },
      {
        date: '2023-03-20',
        type: 'Jurisprudência',
        sourceName: 'TST — Nova redação da OJ 394 da SDI-1',
        summary: 'Majoração do DSR pelas horas extras habituais repercute em férias, 13º, aviso prévio e FGTS (a partir de 20/03/2023). Atualizada na Meta J09.',
        url: OFFICIAL_URLS.tstSum
      }
    ]
  };

  const SOURCE_URL_BY_TYPE = {
    'Lei Seca': OFFICIAL_URLS.cf,
    'Súmula TST': OFFICIAL_URLS.tstSum,
    'OJ TST': OFFICIAL_URLS.tstSum,
    'Jurisprudência TRT-23': OFFICIAL_URLS.trt23,
    'Súmula STF/STJ': OFFICIAL_URLS.stfSv
  };

  const appState = {
    data: null,
    radar: FALLBACK_RADAR,
    expandedVariantCache: null,
    activeTab: 'metas',
    metaFilter: 'block-1',
    cargoFilter: 'all',
    searchQuery: '',
    reviewSubtab: 'errors',
    lastAutoMatch: null,
    session: null,
    toastTimer: null,
    syncPushTimer: null,
    syncStatus: 'idle', // 'idle' | 'syncing' | 'synced' | 'error'
    lastSyncAt: null
  };

  const $ = (id) => document.getElementById(id);

  function normalizeText(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    if (appState.toastTimer) clearTimeout(appState.toastTimer);
    appState.toastTimer = setTimeout(() => {
      el.classList.remove('show');
    }, 2800);
  }

  function isExtensionEnv() {
    return typeof chrome !== 'undefined' && Boolean(chrome.runtime && chrome.runtime.id);
  }

  function getExpandedVariants() {
    if (!appState.data || !appState.data.settings.expandLiteralVariants) return [];
    if (!appState.expandedVariantCache) {
      appState.expandedVariantCache = Generator.expandBankVariants(BUILTIN_BASE_QUESTIONS);
    }
    return appState.expandedVariantCache;
  }

  function getAllMetas() {
    return [...(appState.data.customMetas || []), ...TEC_PRIORITY_METAS, ...BUILTIN_METAS];
  }

  function getAllQuestions() {
    return [
      ...BUILTIN_BASE_QUESTIONS,
      ...getExpandedVariants(),
      ...(appState.data.customQuestions || [])
    ];
  }

  function getQuestionById(id) {
    return getAllQuestions().find(q => q.id === id);
  }

  function getQuestionsForMeta(metaId) {
    return getAllQuestions().filter(q => q.metaId === metaId);
  }

  async function persist() {
    await Storage.saveState(appState.data);
    scheduleCloudPush();
  }

  /* ---------- Cloud Sync (GitHub Gist Privado PC ↔ iPhone) ---------- */
  function renderCloudSyncUI() {
    const pill = $('cloudSyncPill');
    const configured = CloudSync && CloudSync.isConfigured();

    pill.classList.remove('connected', 'syncing', 'error');
    if (!configured) {
      pill.textContent = '☁️ Conectar';
    } else if (appState.syncStatus === 'syncing') {
      pill.classList.add('syncing');
      pill.textContent = '☁️ Sincr...';
    } else if (appState.syncStatus === 'error') {
      pill.classList.add('error');
      pill.textContent = '☁️ Offline';
    } else {
      pill.classList.add('connected');
      pill.textContent = '☁️ Nuvem';
    }

    const badge = $('syncStatusBadge');
    const discBox = $('syncDisconnectedBox');
    const connBox = $('syncConnectedBox');
    if (!badge || !discBox || !connBox) return;

    if (configured) {
      badge.textContent = appState.syncStatus === 'syncing' ? 'Sincronizando...' : 'Conectado ✓';
      badge.className = 'badge badge-law';
      discBox.classList.add('hidden');
      connBox.classList.remove('hidden');
      if (appState.lastSyncAt) {
        const hora = new Date(appState.lastSyncAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const lidas = Object.keys(appState.data.completedMetas || {}).length;
        const revisadas = Object.keys(appState.data.reviewedMetas || {}).length;
        const resp = computeOverallAccuracy().total;
        $('syncConnectedInfo').textContent = `✅ Nuvem ativa (${hora}) • ${lidas} lidas (1ª L.), ${revisadas} revisadas, ${resp} questões respondidas. Sincroniza automático a cada 15s entre PC e iPhone!`;
      }
    } else {
      badge.textContent = 'Desconectado';
      badge.className = 'badge badge-articles';
      discBox.classList.remove('hidden');
      connBox.classList.add('hidden');
    }
  }

  function scheduleCloudPush() {
    if (!CloudSync || !CloudSync.isConfigured()) return;
    if (appState.syncPushTimer) clearTimeout(appState.syncPushTimer);
    appState.syncPushTimer = setTimeout(() => {
      runCloudSync(false);
    }, 900);
  }

  async function runCloudSync(showFeedback) {
    if (!CloudSync || !CloudSync.isConfigured()) return false;
    try {
      appState.syncStatus = 'syncing';
      renderCloudSyncUI();
      const res = await CloudSync.syncNow(appState.data, { push: true });
      if (res && res.synced && res.state) {
        appState.data = res.state;
        appState.expandedVariantCache = null;
        // Se não estiver no meio de uma questão aberta, atualiza a sessão em RAM com a da nuvem
        if (appState.activeTab !== 'quiz') {
          appState.session = null;
        }
        await Storage.saveState(appState.data);
        appState.syncStatus = 'synced';
        appState.lastSyncAt = res.syncedAt || Date.now();
        applyTheme();
        renderHeaderIndicators();
        renderMetas();
        if (appState.activeTab === 'review') renderReview();
        if (showFeedback) {
          const lidas = Object.keys(appState.data.completedMetas || {}).length;
          showToast(`☁️ Sincronizado! (${lidas} metas lidas na nuvem)`);
        }
      }
      renderCloudSyncUI();
      return true;
    } catch (err) {
      appState.syncStatus = 'error';
      renderCloudSyncUI();
      if (showFeedback) {
        const msg = err && err.status === 401
          ? 'Chave do GitHub inválida ou sem permissão "gist". Gere uma nova chave.'
          : 'Sem conexão com a nuvem agora (seus dados continuam salvos no aparelho).';
        showToast(msg);
      }
      return false;
    }
  }

  function applySessionLimit(pool) {
    const size = Number(appState.data.settings.sessionSize);
    if (!size || size <= 0) return pool; // "Todas"
    return pool.slice(0, size);
  }

  /* ---------- Theme & Environment ---------- */
  function applyTheme() {
    const isDark = appState.data.settings.theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    $('themeToggleBtn').textContent = isDark ? '☀️' : '🌙';
  }

  async function toggleTheme() {
    appState.data.settings.theme = appState.data.settings.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    await persist();
  }

  function setupEnvironment() {
    if (isExtensionEnv()) {
      $('envBadge').textContent = '140 Metas TRT 23 • Extensão';
      $('captureTabBtn').classList.remove('hidden');
      $('openTabBtn').style.display = 'inline-flex';
      $('openTabBtn').addEventListener('click', () => {
        chrome.tabs.create({ url: chrome.runtime.getURL('index.html') });
      });

      chrome.runtime.onMessage.addListener((msg) => {
        if (msg && msg.type === 'CAPTURED_SELECTION' && msg.text) {
          applyCapturedText(msg.text, msg.title);
        }
      });
    } else if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  async function loadRadarData() {
    try {
      const resp = await fetch('./data/updates.json', { cache: 'no-store' });
      if (resp.ok) {
        const json = await resp.json();
        if (json && Array.isArray(json.monitoredSources)) {
          appState.radar = json;
        }
      }
    } catch (_) {}
    renderRadar();
  }

  function populateTargetMetaSelect() {
    const sel = $('pasteTargetMeta');
    const prev = sel.value;
    sel.innerHTML = '<option value="__new__">➕ Criar novo Caderno em Erros do TEC</option>';
    for (const m of BUILTIN_METAS) {
      const opt = document.createElement('option');
      opt.value = m.id;
      opt.textContent = `${m.code} — ${m.law} (${m.part})`;
      sel.appendChild(opt);
    }
    if (prev && Array.from(sel.options).some(o => o.value === prev)) {
      sel.value = prev;
    }
  }

  function applyCapturedText(text, pageTitle) {
    switchTab('paste');
    $('pasteTextarea').value = text;
    if (pageTitle && !$('pasteMetaTitle').value.trim()) {
      const cleanTitle = pageTitle.replace(/\s*[-|].*$/, '').trim().slice(0, 48);
      $('pasteMetaTitle').value = cleanTitle ? `TEC — ${cleanTitle}` : 'Erro do TEC';
    }
    updateLivePreview();
    showToast('📋 Texto oficial capturado!');
  }

  async function captureFromActiveTab() {
    if (!isExtensionEnv() || !chrome.tabs || !chrome.scripting) {
      showToast('No celular/web, digite o assunto acima ou cole o texto oficial abaixo.');
      return;
    }
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tab || !tab.id) return;
      const results = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: () => window.getSelection ? window.getSelection().toString() : ''
      });
      const selected = results && results[0] && results[0].result ? results[0].result.trim() : '';
      if (!selected) {
        showToast('Selecione os artigos/súmulas na página primeiro!');
        return;
      }
      applyCapturedText(selected, tab.title);
    } catch (_) {
      showToast('Copie o trecho oficial e cole no campo abaixo.');
    }
  }

  /* ---------- Navigation ---------- */
  function switchTab(tabName) {
    appState.activeTab = tabName;
    document.querySelectorAll('.view-panel').forEach(el => el.classList.remove('active'));
    const target = $(`view-${tabName}`);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });

    if (tabName === 'metas') renderMetas();
    if (tabName === 'review') renderReview();
    if (tabName === 'quiz') renderQuizView();
    if (tabName === 'radar') renderRadar();
  }

  /* ---------- Motor de Revisão Espaçada (SRS: 1d -> 3d -> 7d -> 15d -> 30d) ---------- */
  const DAY_MS = 86400000;

  function computeNextSRS(prevStat, isHit, now) {
    const prevStreak = (prevStat && typeof prevStat.streak === 'number')
      ? prevStat.streak
      : (prevStat && prevStat.lastResult === true ? 1 : 0);

    if (!isHit) {
      return {
        streak: 0,
        intervalDays: 1,
        nextReviewAt: now + 1 * DAY_MS
      };
    }
    const newStreak = prevStreak + 1;
    let days = 3;
    if (newStreak === 1) days = 3;
    else if (newStreak === 2) days = 7;
    else if (newStreak === 3) days = 15;
    else days = 30;
    return {
      streak: newStreak,
      intervalDays: days,
      nextReviewAt: now + days * DAY_MS
    };
  }

  function getDueReviewQuestions() {
    const now = Date.now();
    const allQs = getAllQuestions();
    const dueList = [];
    const seen = new Set();

    // 1) Questões já respondidas cujo prazo SRS venceu hoje
    for (const q of allQs) {
      const st = appState.data.questionStats[q.id];
      if (!st) continue;
      const dueAt = st.nextReviewAt
        ? st.nextReviewAt
        : (st.lastResult === false ? (st.lastAt || 0) + DAY_MS : (st.lastAt || 0) + 3 * DAY_MS);
      if (dueAt <= now) {
        dueList.push({ q, overdueMs: now - dueAt, missed: st.lastResult === false });
        seen.add(q.id);
      }
    }

    // 2) Metas marcadas como "1ª L." há >= 24h que ainda têm questões inéditas para revisão de 24h
    for (const [metaId, readAt] of Object.entries(appState.data.completedMetas || {})) {
      if (!readAt || (now - Number(readAt)) < DAY_MS) continue;
      const metaQs = allQs.filter(q => q.metaId === metaId && !seen.has(q.id));
      const answeredCount = metaQs.filter(q => Boolean(appState.data.questionStats[q.id])).length;
      if (answeredCount === 0 && metaQs.length > 0) {
        metaQs.slice(0, 4).forEach(q => {
          dueList.push({ q, overdueMs: now - Number(readAt), missed: false });
          seen.add(q.id);
        });
      }
    }

    dueList.sort((a, b) => {
      if (a.missed !== b.missed) return a.missed ? -1 : 1;
      return b.overdueMs - a.overdueMs;
    });
    return dueList.map(x => x.q);
  }

  function getSrsBuckets() {
    const now = Date.now();
    let dueToday = 0;
    let next3d = 0;
    let mid = 0;
    let mastered = 0;

    for (const st of Object.values(appState.data.questionStats || {})) {
      if (!st) continue;
      const dueAt = st.nextReviewAt
        ? st.nextReviewAt
        : (st.lastResult === false ? (st.lastAt || 0) + DAY_MS : (st.lastAt || 0) + 3 * DAY_MS);
      const daysLeft = (dueAt - now) / DAY_MS;

      if (dueAt <= now) {
        dueToday += 1;
      } else if ((st.intervalDays || 0) >= 30) {
        mastered += 1;
      } else if (daysLeft <= 3) {
        next3d += 1;
      } else {
        mid += 1;
      }
    }

    // Soma também a fila de revisão de 24h das metas marcadas como lidas
    const totalDue = Math.max(dueToday, getDueReviewQuestions().length);
    return { dueToday: totalDue, next3d, mid, mastered };
  }

  function getMetaSrsBadgeHtml(metaId, qs) {
    const now = Date.now();
    const readAt = appState.data.completedMetas[metaId];
    if (!readAt && !qs.some(q => Boolean(appState.data.questionStats[q.id]))) return '';

    let dueInMeta = 0;
    let soonestFuture = Infinity;
    let answeredInMeta = 0;
    let mastered30 = 0;

    for (const q of qs) {
      const st = appState.data.questionStats[q.id];
      if (!st) continue;
      answeredInMeta += 1;
      const dueAt = st.nextReviewAt
        ? st.nextReviewAt
        : (st.lastResult === false ? (st.lastAt || 0) + DAY_MS : (st.lastAt || 0) + 3 * DAY_MS);
      if (dueAt <= now) dueInMeta += 1;
      else if (dueAt < soonestFuture) soonestFuture = dueAt;
      if ((st.intervalDays || 0) >= 30) mastered30 += 1;
    }

    if (dueInMeta > 0 || (readAt && (now - Number(readAt)) >= DAY_MS && answeredInMeta === 0)) {
      return '<span class="badge badge-custom">⏰ Rev. vencida</span>';
    }
    if (answeredInMeta > 0 && mastered30 === qs.length) {
      return '<span class="badge badge-articles" style="color:var(--success);">🏆 Dominada (30d)</span>';
    }
    if (soonestFuture < Infinity) {
      const d = Math.max(1, Math.ceil((soonestFuture - now) / DAY_MS));
      return `<span class="badge badge-articles">📅 Rev. em ${d}d</span>`;
    }
    return '';
  }

  function startDailySrsSession() {
    const saved = appState.data.activeSession;
    if (saved && saved.mode === 'srs-daily' && saved.index < saved.questionIds.length) {
      if (restoreSavedSessionIfAny()) {
        showToast(`▶️ Retomando Revisão do Dia (${appState.session.index + 1}/${appState.session.questions.length})!`);
        switchTab('quiz');
        return;
      }
    }

    const due = getDueReviewQuestions();
    if (due.length === 0) {
      showToast('🎉 Revisão do Dia 100% em dia! Marque novas metas ou treine os 6 Erros TEC.');
      return;
    }

    startQuizSession({
      title: `🧠 Revisão do Dia (${due.length})`,
      mode: 'srs-daily',
      metaId: null,
      questions: applySessionLimit(due)
    });
  }

  /* ---------- Header & Accuracy ---------- */
  function renderHeaderIndicators() {
    $('streakPill').textContent = `🔥 ${appState.data.streak.count || 0}`;
    const errCount = appState.data.errorNotebook.length;
    $('heroErrorCount').textContent = errCount;
    const dueCount = getDueReviewQuestions().length;
    if ($('heroSrsCount')) $('heroSrsCount').textContent = dueCount;
    if ($('reviewSrsCount')) $('reviewSrsCount').textContent = dueCount;
    const totalNavBadge = errCount + dueCount;
    const badge = $('navErrorBadge');
    if (totalNavBadge > 0) {
      badge.textContent = totalNavBadge > 99 ? '99+' : String(totalNavBadge);
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }

  function computeOverallAccuracy() {
    let hits = 0;
    let total = 0;
    for (const stat of Object.values(appState.data.questionStats)) {
      hits += stat.correct || 0;
      total += (stat.correct || 0) + (stat.wrong || 0);
    }
    return {
      hits,
      total,
      percent: total > 0 ? Math.round((hits / total) * 100) : 0
    };
  }

  function updateExamCountdown() {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const exam = new Date(EXAM_DATE_ISO + 'T00:00:00');
      const diff = Math.max(0, Math.ceil((exam - today) / 86400000));
      $('examCountdownText').textContent = `Edital 01/2026 • Prova 16/05/2027 • Faltam ${diff} dias`;
    } catch (_) {}
  }

  /* ---------- TAB 1: 140 METAS (10 BLOCOS) ---------- */
  function renderMetas() {
    updateExamCountdown();
    const allMetas = getAllMetas();
    const planCompletedCount = BUILTIN_METAS.filter(m => Boolean(appState.data.completedMetas[m.id])).length;
    const planReviewedCount = BUILTIN_METAS.filter(m => Boolean(appState.data.reviewedMetas[m.id])).length;
    const pct = BUILTIN_METAS.length > 0 ? Math.round((planCompletedCount / BUILTIN_METAS.length) * 100) : 0;
    const acc = computeOverallAccuracy();
    const totalBankCount = getAllQuestions().length;

    $('heroProgressTitle').textContent = `${planCompletedCount} de ${BUILTIN_METAS.length} metas (1ª L.)`;
    $('heroProgressBar').style.width = `${pct}%`;
    $('heroAccuracyValue').textContent = acc.total > 0 ? `${acc.percent}%` : '—';
    $('heroBankSummary').textContent = `Banco: ${totalBankCount} questões oficiais • ${planReviewedCount} revisadas (REV.)`;
    $('sessionSizeSelect').value = String(appState.data.settings.sessionSize);

    renderResumeBanner();
    renderHeaderIndicators();

    const queryNorm = normalizeText(appState.searchQuery.trim());

    const filtered = allMetas.filter(meta => {
      // Filtro de Cargo
      if (appState.cargoFilter !== 'all' && meta.isBuiltIn) {
        if (meta.cargo !== appState.cargoFilter) return false;
      }

      // Filtro de Busca livre (quando há busca, pesquisa em todas as 140 metas!)
      if (queryNorm) {
        const hay = normalizeText(`${meta.code || ''} ${meta.law} ${meta.title} ${meta.keywords || ''} ${meta.blockName || ''}`);
        return queryNorm.split(/\s+/).every(tok => hay.includes(tok));
      }

      // Filtro por Bloco / Status
      const isRead = Boolean(appState.data.completedMetas[meta.id]);
      if (appState.metaFilter === 'all') return !meta.isTecPriority;
      if (appState.metaFilter === 'custom') return !meta.isBuiltIn || Boolean(meta.isTecPriority);
      if (appState.metaFilter === 'read') return isRead;
      if (appState.metaFilter.startsWith('block-')) {
        if (meta.isTecPriority) return false;
        const bNum = Number(appState.metaFilter.replace('block-', ''));
        return meta.block === bNum;
      }
      return true;
    });

    const listEl = $('metasList');
    listEl.innerHTML = '';

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.innerHTML = appState.metaFilter === 'custom'
        ? '<strong>Nenhum Caderno de Erro do TEC ainda</strong><p>Vá em <b>➕ Erros TEC</b>, digite o assunto que você errou no TEC e o app cria automaticamente o banco de Lei Seca!</p>'
        : '<strong>Nenhuma meta encontrada neste filtro</strong><p>Limpe a busca ou troque o bloco/cargo acima.</p>';
      listEl.appendChild(empty);
      return;
    }

    for (const meta of filtered) {
      const isRead = Boolean(appState.data.completedMetas[meta.id]);
      const isRev = Boolean(appState.data.reviewedMetas[meta.id]);
      const qs = getQuestionsForMeta(meta.id);
      const mastered = qs.filter(q => {
        const st = appState.data.questionStats[q.id];
        return st && st.lastResult === true;
      }).length;
      const remaining = Math.max(0, qs.length - mastered);
      const hasPausedHere = appState.data.activeSession &&
        appState.data.activeSession.metaId === meta.id &&
        appState.data.activeSession.index < appState.data.activeSession.questionIds.length;
      const trainBtnLabel = hasPausedHere
        ? `▶️ Continuar (${appState.data.activeSession.index + 1}/${appState.data.activeSession.questionIds.length})`
        : (remaining > 0 && mastered > 0
          ? `⚡ Continuar (${remaining} rest.)`
          : (remaining === 0 && qs.length > 0 ? `🔄 Revisar (${qs.length})` : `⚡ Treinar (${qs.length})`));
      const masteryPct = qs.length > 0 ? Math.round((mastered / qs.length) * 100) : 0;

      const card = document.createElement('article');
      card.className = `meta-card${isRead ? ' is-read' : ''}`;

      const badgeHtml = meta.isTecPriority
        ? `<span class="badge badge-custom" style="background:var(--danger-soft); color:var(--danger);">🎯 ${escapeHtml(meta.code)} • Reforço TEC</span>`
        : (meta.isBuiltIn
          ? `<span class="badge badge-law">${escapeHtml(meta.code)} • ${escapeHtml(meta.blockShort)}</span>`
          : `<span class="badge badge-custom">🎯 Erro TEC</span>`);

      const cargoBadge = meta.cargo
        ? `<span class="badge badge-articles">${escapeHtml(meta.cargo)}</span>`
        : '';

      const partBadge = meta.part
        ? `<span class="badge badge-articles">Parte ${escapeHtml(meta.part)}</span>`
        : '';

      const srsBadge = getMetaSrsBadgeHtml(meta.id, qs);

      const officialLinkHtml = meta.planaltoUrl
        ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(meta.planaltoUrl)}" target="_blank" rel="noopener noreferrer" title="Abrir norma oficial">📖 Lei</a>`
        : '';

      const expandBtnHtml = meta.isBuiltIn
        ? `<button type="button" class="btn btn-secondary btn-sm" data-action="expand-meta" data-meta-id="${escapeHtml(meta.id)}" title="Adicionar mais artigos oficiais ao banco desta meta">➕ Banco</button>`
        : `<button type="button" class="btn btn-danger-outline btn-sm" data-action="delete-meta" data-meta-id="${escapeHtml(meta.id)}" title="Excluir caderno">🗑</button>`;

      card.innerHTML = `
        <div class="meta-header">
          <div style="min-width:0;">
            <div class="meta-badges">
              ${badgeHtml}
              ${cargoBadge}
              ${partBadge}
              ${srsBadge}
            </div>
            <h3 class="meta-title">${escapeHtml(meta.law)}</h3>
          </div>
          <div class="meta-check-group">
            <button type="button" class="read-toggle ${isRead ? 'checked' : ''}" data-action="toggle-read" data-meta-id="${escapeHtml(meta.id)}">
              ${isRead ? '✓ 1ª L.' : '○ 1ª L.'}
            </button>
            <button type="button" class="rev-toggle ${isRev ? 'checked' : ''}" data-action="toggle-rev" data-meta-id="${escapeHtml(meta.id)}">
              ${isRev ? '✓ REV.' : '○ REV.'}
            </button>
          </div>
        </div>
        <p class="meta-summary">${escapeHtml(meta.title)}</p>
        <div class="meta-footer">
          <div class="meta-mastery">
            <span>${mastered}/${qs.length} no banco</span>
            <div class="mini-bar"><div class="mini-bar-fill" style="width:${masteryPct}%"></div></div>
          </div>
          <div class="meta-actions">
            ${officialLinkHtml}
            ${expandBtnHtml}
            <button type="button" class="btn btn-primary btn-sm" data-action="train-meta" data-meta-id="${escapeHtml(meta.id)}">
              ${trainBtnLabel}
            </button>
          </div>
        </div>
      `;

      listEl.appendChild(card);
    }
  }

  async function toggleMetaRead(metaId) {
    const now = Date.now();
    if (appState.data.completedMetas[metaId]) {
      delete appState.data.completedMetas[metaId];
      appState.data.uncompletedMetas[metaId] = now;
      showToast('1ª Leitura desmarcada.');
    } else {
      appState.data.completedMetas[metaId] = now;
      delete appState.data.uncompletedMetas[metaId];
      showToast('✅ 1ª Leitura concluída! Já entrou no "Treinar só o que já li".');
    }
    await persist();
    renderMetas();
  }

  async function toggleMetaRev(metaId) {
    const now = Date.now();
    if (appState.data.reviewedMetas[metaId]) {
      delete appState.data.reviewedMetas[metaId];
      appState.data.unreviewedMetas[metaId] = now;
      showToast('Revisão (REV.) desmarcada.');
    } else {
      appState.data.reviewedMetas[metaId] = now;
      delete appState.data.unreviewedMetas[metaId];
      if (!appState.data.completedMetas[metaId]) {
        appState.data.completedMetas[metaId] = now;
        delete appState.data.uncompletedMetas[metaId];
      }
      showToast('🔁 Revisão (REV.) marcada!');
    }
    await persist();
    renderMetas();
  }

  function openExpandMeta(metaId) {
    switchTab('paste');
    $('pasteTargetMeta').value = metaId;
    toggleNewMetaFields();
    const meta = BUILTIN_METAS.find(m => m.id === metaId);
    if (meta) {
      showToast(`Cole artigos oficiais de ${meta.code} (${meta.law}) para ampliar o banco!`);
    }
    $('pasteTextarea').focus();
  }

  async function deleteCustomMeta(metaId) {
    appState.data.customMetas = appState.data.customMetas.filter(m => m.id !== metaId);
    const removedIds = new Set(
      appState.data.customQuestions.filter(q => q.metaId === metaId).map(q => q.id)
    );
    appState.data.customQuestions = appState.data.customQuestions.filter(q => q.metaId !== metaId);
    appState.data.errorNotebook = appState.data.errorNotebook.filter(id => !removedIds.has(id));
    appState.data.bookmarks = appState.data.bookmarks.filter(id => !removedIds.has(id));
    delete appState.data.completedMetas[metaId];
    delete appState.data.reviewedMetas[metaId];
    await persist();
    renderMetas();
    showToast('Caderno de Erro do TEC removido.');
  }

  function renderResumeBanner() {
    const banner = $('resumeBanner');
    if (!banner) return;
    const saved = appState.data && appState.data.activeSession;
    if (!saved || !Array.isArray(saved.questionIds) || saved.index >= saved.questionIds.length) {
      banner.classList.add('hidden');
      return;
    }
    banner.classList.remove('hidden');
    $('resumeBannerTitle').textContent = `▶️ Continuar: ${saved.title}`;
    $('resumeBannerSubtitle').textContent = `Questão ${saved.index + 1} de ${saved.questionIds.length} • ${saved.hits || 0} acertos / ${saved.misses || 0} erros`;
  }

  function restoreSavedSessionIfAny() {
    const saved = appState.data && appState.data.activeSession;
    if (!saved || !Array.isArray(saved.questionIds) || saved.index >= saved.questionIds.length) {
      return false;
    }
    const qs = saved.questionIds.map(id => getQuestionById(id)).filter(Boolean);
    if (qs.length === 0 || saved.index >= qs.length) return false;
    const missedQs = (saved.missedIds || []).map(id => getQuestionById(id)).filter(Boolean);
    appState.session = {
      title: saved.title,
      mode: saved.mode,
      metaId: saved.metaId || null,
      questions: qs,
      index: saved.index,
      answered: false,
      hits: saved.hits || 0,
      misses: saved.misses || 0,
      missedQuestions: missedQs
    };
    return true;
  }

  function saveActiveSessionSnapshot() {
    const s = appState.session;
    if (!s || s.index >= s.questions.length) {
      appState.data.activeSession = null;
      return;
    }
    // Se já respondeu a questão atual, salva apontando para a PRÓXIMA questão para nunca repetir!
    const nextIdx = s.answered ? s.index + 1 : s.index;
    if (nextIdx >= s.questions.length) {
      appState.data.activeSession = null;
      return;
    }
    appState.data.activeSession = {
      title: s.title,
      mode: s.mode,
      metaId: s.metaId || null,
      questionIds: s.questions.map(q => q.id),
      index: nextIdx,
      hits: s.hits,
      misses: s.misses,
      missedIds: s.missedQuestions.map(q => q.id),
      updatedAt: Date.now()
    };
  }

  function startTecPrioritySession() {
    const tecIds = new Set(TEC_PRIORITY_METAS.map(m => m.id));
    const pool = getAllQuestions().filter(q => tecIds.has(q.metaId));
    if (pool.length === 0) {
      showToast('Nenhum assunto prioritário encontrado.');
      return;
    }

    const saved = appState.data.activeSession;
    if (saved && saved.mode === 'tec-priority' && saved.index < saved.questionIds.length) {
      if (restoreSavedSessionIfAny()) {
        showToast(`▶️ Retomando Meus 6 Erros TEC (${appState.session.index + 1}/${appState.session.questions.length})!`);
        switchTab('quiz');
        return;
      }
    }

    const pending = pool.filter(q => {
      const st = appState.data.questionStats[q.id];
      return !st || st.lastResult !== true;
    });
    const target = pending.length > 0 ? pending : pool;
    if (pending.length === 0) {
      showToast('🏆 Você já dominou os 6 assuntos do TEC! Iniciando revisão completa.');
    }

    startQuizSession({
      title: 'Reforço TEC (6 Assuntos)',
      mode: 'tec-priority',
      metaId: null,
      questions: applySessionLimit(shuffle(target))
    });
  }

  function startTrainReadMetas() {
    const readIds = Object.keys(appState.data.completedMetas);
    if (readIds.length === 0) {
      showToast('Marque "○ 1ª L." nas metas lidas — abrindo o Dia 001 (Constitucional) para você começar!');
      startMetaSession('dia-001');
      return;
    }

    // Se já tem uma sessão "read-metas" em andamento, retoma exatamente de onde parou!
    const saved = appState.data.activeSession;
    if (saved && saved.mode === 'read-metas' && saved.index < saved.questionIds.length) {
      if (restoreSavedSessionIfAny()) {
        showToast(`▶️ Retomando da questão ${appState.session.index + 1}/${appState.session.questions.length}!`);
        switchTab('quiz');
        return;
      }
    }

    const pool = getAllQuestions().filter(q => Boolean(appState.data.completedMetas[q.metaId]));
    if (pool.length === 0) {
      showToast('Nenhuma questão encontrada nas metas marcadas.');
      return;
    }

    // Filtra SOMENTE inéditas + erradas (pula as que você já acertou!)
    const pendingPool = pool.filter(q => {
      const st = appState.data.questionStats[q.id];
      return !st || st.lastResult !== true;
    });

    const sourcePool = pendingPool.length > 0 ? pendingPool : pool;
    const isFullReview = pendingPool.length === 0;
    if (isFullReview) {
      showToast('🏆 Você já dominou 100% das metas lidas! Iniciando revisão geral.');
    }

    const prioritized = sourcePool.slice().sort((a, b) => {
      const sa = appState.data.questionStats[a.id];
      const sb = appState.data.questionStats[b.id];
      const scoreA = !sa ? 1 : (sa.lastResult === false ? 0 : 2);
      const scoreB = !sb ? 1 : (sb.lastResult === false ? 0 : 2);
      if (scoreA !== scoreB) return scoreA - scoreB;
      return Math.random() - 0.5;
    });

    const chosen = applySessionLimit(prioritized);
    startQuizSession({
      title: `O que já li (${readIds.length} ${readIds.length === 1 ? 'meta' : 'metas'})`,
      mode: 'read-metas',
      metaId: null,
      questions: chosen
    });
  }

  function startMetaSession(metaId) {
    const meta = getAllMetas().find(m => m.id === metaId);
    if (!meta) return;

    // Se já há uma sessão pausada dessa MESMA meta, retoma exatamente de onde parou!
    const saved = appState.data.activeSession;
    if (saved && saved.metaId === metaId && saved.index < saved.questionIds.length) {
      if (restoreSavedSessionIfAny()) {
        showToast(`▶️ Retomando ${meta.code || meta.law} na questão ${appState.session.index + 1}/${appState.session.questions.length}!`);
        switchTab('quiz');
        return;
      }
    }

    const allMetaQs = getQuestionsForMeta(metaId);
    if (allMetaQs.length === 0) {
      showToast('Esta meta ainda não possui questões no banco. Use "➕ Banco" para adicionar!');
      return;
    }

    // Pula as já acertadas — mostra somente as inéditas + erradas!
    const pendingQs = allMetaQs.filter(q => {
      const st = appState.data.questionStats[q.id];
      return !st || st.lastResult !== true;
    });

    let targetPool = pendingQs;
    if (pendingQs.length === 0) {
      targetPool = allMetaQs;
      showToast(`🏆 Você já concluiu todas de ${meta.code || meta.law}! Iniciando revisão completa.`);
    } else if (pendingQs.length < allMetaQs.length) {
      showToast(`Continuando: ${pendingQs.length} questão(ões) restante(s) nesta meta!`);
    }

    const qs = applySessionLimit(shuffle(targetPool));
    startQuizSession({
      title: `${meta.code || 'Erro TEC'} • ${meta.law}`,
      mode: 'meta',
      metaId,
      questions: qs
    });
  }

  /* ---------- TAB 2: QUIZ ENGINE ---------- */
  function startQuizSession({ title, mode, metaId, questions }) {
    appState.session = {
      title,
      mode,
      metaId: metaId || null,
      questions: questions.slice(),
      index: 0,
      answered: false,
      hits: 0,
      misses: 0,
      missedQuestions: []
    };
    saveActiveSessionSnapshot();
    persist();
    switchTab('quiz');
  }

  function renderQuizView() {
    if (!appState.session) {
      restoreSavedSessionIfAny();
    }
    const s = appState.session;
    if (!s || s.questions.length === 0) {
      $('quizEmptyState').classList.remove('hidden');
      $('quizActiveArea').classList.add('hidden');
      $('quizSummaryArea').classList.add('hidden');
      return;
    }

    $('quizEmptyState').classList.add('hidden');

    if (s.index >= s.questions.length) {
      $('quizActiveArea').classList.add('hidden');
      $('quizSummaryArea').classList.remove('hidden');
      renderQuizSummary();
      return;
    }

    $('quizSummaryArea').classList.add('hidden');
    $('quizActiveArea').classList.remove('hidden');

    const q = s.questions[s.index];
    const total = s.questions.length;
    const currentNum = s.index + 1;

    $('quizSessionLabel').textContent = s.title;
    $('quizCounter').textContent = `${currentNum} / ${total}`;
    $('quizProgressFill').style.width = `${Math.round((currentNum / total) * 100)}%`;

    $('qLawBadge').textContent = q.law || 'Lei Seca';
    const hideArt = appState.data.settings.hideArticleBeforeAnswer && !s.answered;
    $('qArticleBadge').textContent = hideArt ? 'Referência oculta (Simulado)' : (q.articleRef || 'Dispositivo');

    const stBadge = $('qSourceTypeBadge');
    if (q.level === 'Nível Superior FCC') {
      stBadge.textContent = `FCC Nível Superior • ${q.sourceType || 'Lei Seca'}`;
      stBadge.className = 'badge badge-fcc';
    } else if (q.sourceType) {
      stBadge.textContent = q.sourceType;
      stBadge.className = 'badge badge-custom';
    } else {
      stBadge.classList.add('hidden');
    }

    updateBookmarkButton(q.id);
    $('qStatement').textContent = q.statement;

    const btnC = $('btnCerto');
    const btnE = $('btnErrado');
    btnC.disabled = s.answered;
    btnE.disabled = s.answered;
    btnC.classList.remove('selected-correct', 'selected-wrong');
    btnE.classList.remove('selected-correct', 'selected-wrong');

    if (!s.answered) {
      $('feedbackBox').classList.add('hidden');
    }
  }

  function updateBookmarkButton(qId) {
    const isFav = appState.data.bookmarks.includes(qId);
    const btn = $('qBookmarkBtn');
    btn.classList.toggle('active', isFav);
    btn.textContent = isFav ? '★ Salva' : '☆ Salvar';
  }

  function ensureQuestionStored(q) {
    if (!getQuestionById(q.id)) {
      appState.data.customQuestions.push(q);
    }
  }

  async function toggleBookmarkCurrent() {
    if (!appState.session) return;
    const q = appState.session.questions[appState.session.index];
    if (!q) return;
    const idx = appState.data.bookmarks.indexOf(q.id);
    if (idx >= 0) {
      appState.data.bookmarks.splice(idx, 1);
      showToast('Removida das favoritas.');
    } else {
      ensureQuestionStored(q);
      appState.data.bookmarks.unshift(q.id);
      showToast('⭐ Salva nas favoritas para revisão!');
    }
    updateBookmarkButton(q.id);
    await persist();
  }

  function buildHighlightedLiteral(literalText, snippet) {
    const safeLiteral = escapeHtml(literalText);
    if (!snippet) return safeLiteral;
    const safeSnippet = escapeHtml(snippet);
    try {
      const re = new RegExp(`(${escapeRegExp(safeSnippet)})`, 'i');
      if (re.test(safeLiteral)) {
        return safeLiteral.replace(re, '<span class="literal-highlight">$1</span>');
      }
    } catch (_) {}
    return safeLiteral;
  }

  async function submitAnswer(userAnswer) {
    const s = appState.session;
    if (!s || s.answered || s.index >= s.questions.length) return;

    const q = s.questions[s.index];
    const isHit = userAnswer === q.answer;
    s.answered = true;

    if (isHit) s.hits += 1;
    else {
      s.misses += 1;
      s.missedQuestions.push(q);
    }

    Storage.updateStreak(appState.data);
    const nowTs = Date.now();
    const prev = appState.data.questionStats[q.id] || { correct: 0, wrong: 0, streak: 0, intervalDays: 1, nextReviewAt: 0, lastResult: null, lastAt: 0 };
    if (isHit) prev.correct += 1;
    else prev.wrong += 1;
    const srs = computeNextSRS(prev, isHit, nowTs);
    prev.streak = srs.streak;
    prev.intervalDays = srs.intervalDays;
    prev.nextReviewAt = srs.nextReviewAt;
    prev.lastResult = isHit;
    prev.lastAt = nowTs;
    appState.data.questionStats[q.id] = prev;

    const errIdx = appState.data.errorNotebook.indexOf(q.id);
    if (!isHit && errIdx === -1) {
      ensureQuestionStored(q);
      appState.data.errorNotebook.unshift(q.id);
    } else if (isHit && s.mode === 'errors' && errIdx !== -1) {
      appState.data.errorNotebook.splice(errIdx, 1);
    }

    saveActiveSessionSnapshot();
    await persist();
    renderHeaderIndicators();

    $('qArticleBadge').textContent = q.articleRef || 'Dispositivo';

    const btnC = $('btnCerto');
    const btnE = $('btnErrado');
    btnC.disabled = true;
    btnE.disabled = true;
    (userAnswer ? btnC : btnE).classList.add(isHit ? 'selected-correct' : 'selected-wrong');

    const fb = $('feedbackBox');
    fb.classList.remove('hidden', 'is-hit', 'is-miss');
    fb.classList.add(isHit ? 'is-hit' : 'is-miss');

    const gabaritoLabel = q.answer ? 'CERTO' : 'ERRADO';
    $('feedbackHeadline').textContent = isHit
      ? `🎯 Acertou! Gabarito: ${gabaritoLabel}`
      : `⚠️ Caiu na pegadinha! Gabarito: ${gabaritoLabel}`;
    $('feedbackTrapPill').textContent = q.trapType || (q.answer ? 'Literalidade correta' : 'Pegadinha');

    const diffBox = $('diffCompareBox');
    if (!q.answer && q.wrongSnippet && q.correctSnippet) {
      diffBox.classList.remove('hidden');
      $('diffWrongText').textContent = q.wrongSnippet;
      $('diffRightText').textContent = q.correctSnippet;
    } else {
      diffBox.classList.add('hidden');
    }

    $('literalLawTitle').textContent = `Texto Literal Oficial • ${q.law} — ${q.articleRef}`;
    $('literalLawText').innerHTML = buildHighlightedLiteral(q.literalText, q.correctSnippet);

    const srcLink = $('officialSourceLink');
    if (q.sourceUrl) {
      srcLink.href = q.sourceUrl;
      srcLink.classList.remove('hidden');
    } else {
      srcLink.classList.add('hidden');
    }

    const tipBox = $('tipBox');
    if (q.tip) {
      tipBox.classList.remove('hidden');
      $('tipText').textContent = q.tip;
    } else {
      tipBox.classList.add('hidden');
    }

    const srsEl = $('srsNextNote');
    if (srsEl) {
      if (!isHit) {
        srsEl.textContent = '🔁 Revisão Espaçada (SRS): volta em 1 dia (amanhã) + salva no Caderno de Erros.';
      } else if (prev.intervalDays >= 30) {
        srsEl.textContent = `🏆 Dominada (${prev.streak} acertos seguidos)! Próxima revisão em 30 dias.`;
      } else {
        srsEl.textContent = `📅 Revisão Espaçada (SRS): agendada para daqui a ${prev.intervalDays} dias (${prev.streak}º acerto seguido).`;
      }
    }

    const isLast = s.index + 1 >= s.questions.length;
    $('nextQuestionBtn').textContent = isLast ? 'Ver Resultado Final →' : 'Próxima questão →';
  }

  function nextQuestion() {
    const s = appState.session;
    if (!s || !s.answered) return;
    s.index += 1;
    s.answered = false;
    saveActiveSessionSnapshot();
    persist();
    renderQuizView();
  }

  function renderQuizSummary() {
    const s = appState.session;
    const total = s.questions.length;
    const pct = total > 0 ? Math.round((s.hits / total) * 100) : 0;

    $('summaryPercent').textContent = `${pct}%`;
    $('summaryHits').textContent = String(s.hits);
    $('summaryMisses').textContent = String(s.misses);

    if (pct === 100) {
      $('summaryTitle').textContent = 'Gabaritou a Lei Seca! 🏆';
      $('summarySubtitle').textContent = 'Domínio total dos dispositivos desta sessão.';
    } else if (pct >= 75) {
      $('summaryTitle').textContent = 'Ótimo desempenho! 🎯';
      $('summarySubtitle').textContent = 'Os poucos erros já foram salvos no Caderno de Erros.';
    } else {
      $('summaryTitle').textContent = 'Bom treino de fixação! 💪';
      $('summarySubtitle').textContent = 'Refaça agora as pegadinhas que você errou para memorizar.';
    }

    const retryMissed = $('retryMissedBtn');
    if (s.missedQuestions.length > 0) {
      retryMissed.classList.remove('hidden');
      retryMissed.textContent = `🔁 Refazer só as ${s.missedQuestions.length} que errei`;
    } else {
      retryMissed.classList.add('hidden');
    }
  }

  /* ---------- TAB 3: ERROS DO TEC — BUSCA AUTOMÁTICA POR ASSUNTO ---------- */
  function searchOfficialTopic(query) {
    const norm = normalizeText(query).trim();
    if (norm.length < 2) return null;

    const STOPWORDS = new Set(['de', 'da', 'do', 'das', 'dos', 'e', 'em', 'na', 'no', 'a', 'o', 'para', 'com', 'por', 'que', 'sobre', 'art', 'lei']);
    const tokens = norm.split(/\s+/).filter(t => t.length >= 2 && !STOPWORDS.has(t));
    if (tokens.length === 0) return null;

    // 1) Busca nas 140 metas do Plano TRT 23
    const matchedMetas = BUILTIN_METAS.filter(m => {
      const hay = normalizeText(`${m.code} ${m.law} ${m.title} ${m.keywords}`);
      return tokens.some(tok => hay.includes(tok));
    }).map(m => {
      const hay = normalizeText(`${m.code} ${m.law} ${m.title} ${m.keywords}`);
      const score = tokens.reduce((acc, tok) => acc + (hay.includes(tok) ? 1 : 0), 0);
      return { meta: m, score };
    }).sort((a, b) => b.score - a.score);

    const bestScore = matchedMetas.length ? matchedMetas[0].score : 0;
    const topMetas = matchedMetas.filter(x => x.score >= Math.max(1, bestScore)).slice(0, 6).map(x => x.meta);
    const topMetaIds = new Set(topMetas.map(m => m.id));

    // 2) Busca direta nas questões oficiais (por texto OU pertencentes às metas encontradas)
    const allBase = BUILTIN_BASE_QUESTIONS;
    const directMatches = allBase.filter(q => {
      const hay = normalizeText(`${q.law} ${q.articleRef} ${q.statement} ${q.literalText} ${q.tip}`);
      const hits = tokens.reduce((acc, tok) => acc + (hay.includes(tok) ? 1 : 0), 0);
      return hits >= Math.min(tokens.length, 2) || (tokens.length === 1 && hits === 1);
    });

    const metaQuestions = allBase.filter(q => topMetaIds.has(q.metaId));
    const combinedMap = new Map();
    [...directMatches, ...metaQuestions].forEach(q => combinedMap.set(q.id, q));
    const baseQuestions = Array.from(combinedMap.values());

    // 3) Gera variações extras literais para encorpar o banco do assunto automaticamente
    const variants = Generator.expandBankVariants(baseQuestions);
    const totalQuestions = [...baseQuestions, ...variants];

    return {
      query: query.trim(),
      topMetas,
      baseQuestions,
      totalQuestions,
      primaryUrl: (topMetas[0] && topMetas[0].planaltoUrl) || (baseQuestions[0] && baseQuestions[0].sourceUrl) || ''
    };
  }

  function updateAutoTopicMatch() {
    const raw = $('tecTopicInput').value;
    const box = $('autoMatchBox');
    if (raw.trim().length < 2) {
      box.classList.add('hidden');
      appState.lastAutoMatch = null;
      return;
    }

    const res = searchOfficialTopic(raw);
    appState.lastAutoMatch = res;
    box.classList.remove('hidden');

    if (!res || res.totalQuestions.length === 0) {
      box.classList.add('no-match');
      $('autoMatchHeadline').textContent = 'Assunto ainda sem artigos prontos no banco local';
      $('autoMatchCountBadge').textContent = '0 encontradas';
      $('autoMatchMetasChips').innerHTML = '';
      $('autoMatchDesc').textContent = 'Como nunca inventamos lei seca, abra a fonte oficial abaixo, copie o artigo/súmula desse assunto e cole no campo abaixo para criar o banco dele!';
      $('autoCreateTecBtn').classList.add('hidden');
      $('autoMatchOfficialLink').classList.add('hidden');
      return;
    }

    box.classList.remove('no-match');
    $('autoCreateTecBtn').classList.remove('hidden');
    $('autoMatchHeadline').textContent = `✅ Lei Seca encontrada para "${res.query}"!`;
    $('autoMatchCountBadge').textContent = `${res.totalQuestions.length} questões literais`;

    const chipsEl = $('autoMatchMetasChips');
    chipsEl.innerHTML = '';
    res.topMetas.forEach(m => {
      const span = document.createElement('span');
      span.className = 'badge badge-articles';
      span.textContent = `${m.code} • ${m.law}`;
      chipsEl.appendChild(span);
    });

    $('autoMatchDesc').textContent =
      `Encontramos ${res.baseQuestions.length} dispositivo(s) oficial(is) + ${res.totalQuestions.length - res.baseQuestions.length} variação(ões) literal(is) de Certo/Errado. Salve como Caderno de Erro TEC para treinar agora e manter na revisão!`;

    const linkEl = $('autoMatchOfficialLink');
    if (res.primaryUrl) {
      linkEl.href = res.primaryUrl;
      linkEl.classList.remove('hidden');
    } else {
      linkEl.classList.add('hidden');
    }
  }

  async function saveAutoMatchedTecError() {
    const res = appState.lastAutoMatch;
    if (!res || res.totalQuestions.length === 0) return;

    const metaId = `tec-auto-${Date.now()}`;
    const stamp = Date.now().toString(36);
    const clonedQuestions = res.totalQuestions.map((q, idx) => Object.assign({}, q, {
      id: `tec-${stamp}-${idx}`,
      metaId
    }));

    const refsLabel = res.topMetas.length
      ? res.topMetas.slice(0, 2).map(m => m.code).join(', ')
      : `${clonedQuestions.length} dispositivos`;

    const newMeta = {
      id: metaId,
      code: 'Erro TEC',
      block: (res.topMetas[0] && res.topMetas[0].block) || 1,
      blockName: (res.topMetas[0] && res.topMetas[0].blockName) || 'Erros do TEC',
      blockShort: 'Erro TEC',
      cargo: 'TEC',
      law: `Erro TEC: ${res.query}`,
      part: refsLabel,
      title: `Revisão automática de Lei Seca/Súmulas oficiais sobre "${res.query}" (${clonedQuestions.length} questões no banco).`,
      articles: refsLabel,
      summary: `Banco automático criado a partir dos dispositivos oficiais sobre "${res.query}".`,
      planaltoUrl: res.primaryUrl,
      keywords: res.query,
      isBuiltIn: false,
      createdAt: Date.now()
    };

    appState.data.customMetas.unshift(newMeta);
    appState.data.customQuestions.push(...clonedQuestions);
    appState.data.completedMetas[metaId] = Date.now();
    await persist();

    $('tecTopicInput').value = '';
    $('autoMatchBox').classList.add('hidden');
    showToast(`🎯 Banco "${res.query}" salvo com ${clonedQuestions.length} questões literais!`);

    startQuizSession({
      title: `Erro TEC • ${res.query}`,
      mode: 'meta',
      questions: applySessionLimit(shuffle(clonedQuestions))
    });
  }

  /* ---------- TAB 3B: AMPLIAR BANCO COLANDO TEXTO OFICIAL ---------- */
  function toggleNewMetaFields() {
    const isNew = $('pasteTargetMeta').value === '__new__';
    $('newMetaFieldsRow').classList.toggle('hidden', !isNew);
  }

  function updateLivePreview() {
    const text = $('pasteTextarea').value;
    const bar = $('livePreviewBar');
    if (!text.trim()) {
      bar.classList.add('hidden');
      return;
    }
    const analysis = Generator.analyzeLegalText(text);
    bar.classList.remove('hidden');
    if (analysis.provisionCount === 0) {
      $('livePreviewText').textContent = 'Cole trechos oficiais completos (mínimo ~30 caracteres por artigo, súmula ou OJ).';
    } else {
      const refs = analysis.sampleRefs.length ? ` (${analysis.sampleRefs.join(', ')})` : '';
      $('livePreviewText').textContent =
        `✅ ${analysis.provisionCount} dispositivo(s) detectado(s) • ${analysis.trappableCount} pegadinhas + variações literais${refs}`;
    }
  }

  async function handlePasteGenerate(saveToBank) {
    const rawText = $('pasteTextarea').value.trim();
    if (!rawText) {
      showToast('Cole o texto oficial do artigo, Súmula ou OJ primeiro.');
      return;
    }

    const targetMetaVal = $('pasteTargetMeta').value;
    const sourceType = $('pasteSourceType').value;
    const isNew = targetMetaVal === '__new__';
    const existingMeta = !isNew ? BUILTIN_METAS.find(m => m.id === targetMetaVal) : null;

    const metaId = existingMeta ? existingMeta.id : `tec-paste-${Date.now()}`;
    const lawName = existingMeta
      ? existingMeta.law
      : ($('pasteLawName').value.trim() || sourceType);
    const title = existingMeta
      ? `${existingMeta.code} • ${existingMeta.law}`
      : ($('pasteMetaTitle').value.trim() || `Erro TEC — ${sourceType}`);
    const sourceUrl = (existingMeta && existingMeta.planaltoUrl) || SOURCE_URL_BY_TYPE[sourceType] || OFFICIAL_URLS.cf;

    const baseGenerated = Generator.generateQuestionsFromText(rawText, {
      lawName,
      discipline: existingMeta ? existingMeta.blockName : 'Erros do TEC',
      sourceType,
      sourceUrl,
      metaId,
      trapRatio: 0.6
    });

    if (baseGenerated.length === 0) {
      showToast('Cole frases completas ou artigos da lei oficial.');
      return;
    }

    const extraVariants = Generator.expandBankVariants(baseGenerated, metaId, lawName);
    const allGenerated = [...baseGenerated, ...extraVariants];

    if (saveToBank) {
      if (isNew) {
        const newMeta = {
          id: metaId,
          code: 'Erro TEC',
          block: 10,
          blockName: 'Erros do TEC',
          blockShort: 'Erro TEC',
          cargo: 'TEC',
          law: title,
          part: `${allGenerated.length} q.`,
          title: `Banco criado a partir do texto literal oficial (${sourceType}).`,
          articles: `${allGenerated.length} questões`,
          summary: `Texto literal oficial colado pelo usuário.`,
          planaltoUrl: sourceUrl,
          keywords: `${title} ${lawName}`,
          isBuiltIn: false,
          createdAt: Date.now()
        };
        appState.data.customMetas.unshift(newMeta);
        appState.data.completedMetas[metaId] = Date.now();
      }
      appState.data.customQuestions.push(...allGenerated);
      await persist();
      showToast(existingMeta
        ? `💾 +${allGenerated.length} questões adicionadas ao banco de ${existingMeta.code}!`
        : `💾 Caderno "${title}" salvo com ${allGenerated.length} questões!`);
    } else {
      showToast(`⚡ ${allGenerated.length} questões literais geradas!`);
    }

    startQuizSession({
      title,
      mode: saveToBank ? 'meta' : 'instant',
      questions: applySessionLimit(shuffle(allGenerated))
    });
  }

  /* ---------- TAB 4: RADAR DIÁRIO OFICIAL ---------- */
  function renderRadar() {
    const radar = appState.radar || FALLBACK_RADAR;
    let formattedDate = 'Hoje';
    if (radar.lastCheckedAt) {
      try {
        formattedDate = new Date(radar.lastCheckedAt).toLocaleString('pt-BR', {
          day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
        });
      } catch (_) {
        formattedDate = radar.lastCheckedAt;
      }
    }
    $('radarLastCheckBadge').textContent = `Checado: ${formattedDate}`;

    const alertsEl = $('radarAlertsList');
    alertsEl.innerHTML = '';
    const alerts = radar.alerts || [];
    if (alerts.length === 0) {
      alertsEl.innerHTML = '<div class="empty-state"><strong>Sem alterações recentes</strong><p>Monitoramento diário ativo nas fontes oficiais.</p></div>';
    } else {
      for (const item of alerts) {
        const card = document.createElement('div');
        card.className = `radar-alert-card${item.isNew ? ' is-new' : ''}`;
        card.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
            <span class="badge ${item.type === 'Legislação' ? 'badge-law' : 'badge-custom'}">${escapeHtml(item.type)}</span>
            <span style="font-size:11.5px; color:var(--text-muted); font-weight:700;">${escapeHtml(item.date)}</span>
          </div>
          <strong style="font-size:14px;">${escapeHtml(item.sourceName)}</strong>
          <p style="margin:0; font-size:13px; color:var(--text-secondary); line-height:1.45;">${escapeHtml(item.summary)}</p>
          ${item.url ? `<a class="source-link-footer" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">🔗 Abrir texto oficial ↗</a>` : ''}
        `;
        alertsEl.appendChild(card);
      }
    }

    const sourcesEl = $('radarSourcesList');
    sourcesEl.innerHTML = '';
    for (const src of (radar.monitoredSources || [])) {
      const row = document.createElement('div');
      row.className = `radar-source-row${src.changed ? ' has-change' : ''}`;
      const statusBadge = src.changed
        ? '<span class="badge badge-custom">⚠️ Atualizado</span>'
        : '<span class="badge badge-articles" style="color:var(--success);">✓ Monitorado</span>';
      row.innerHTML = `
        <div style="min-width:0;">
          <div style="font-size:13.5px; font-weight:700;">${escapeHtml(src.name)}</div>
          <div style="font-size:11.5px; color:var(--text-muted);">${escapeHtml(src.category)}</div>
        </div>
        <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
          ${statusBadge}
          <a class="btn btn-secondary btn-sm" href="${escapeHtml(src.url)}" target="_blank" rel="noopener noreferrer">Abrir ↗</a>
        </div>
      `;
      sourcesEl.appendChild(row);
    }
  }

  /* ---------- TAB 5: REVISÃO & CONFIGURAÇÕES ---------- */
  function renderReview() {
    const acc = computeOverallAccuracy();
    const buckets = getSrsBuckets();
    if ($('srsDueToday')) $('srsDueToday').textContent = String(buckets.dueToday);
    if ($('srsNext3d')) $('srsNext3d').textContent = String(buckets.next3d);
    if ($('srsMid')) $('srsMid').textContent = String(buckets.mid);
    if ($('srsMastered')) $('srsMastered').textContent = String(buckets.mastered);
    if ($('reviewSrsCount')) $('reviewSrsCount').textContent = String(buckets.dueToday);

    $('kpiAnswered').textContent = String(acc.total);
    $('kpiAccuracy').textContent = acc.total > 0 ? `${acc.percent}%` : '0%';
    $('kpiErrors').textContent = String(appState.data.errorNotebook.length);
    $('kpiBookmarks').textContent = String(appState.data.bookmarks.length);
    $('hideArticleCheckbox').checked = Boolean(appState.data.settings.hideArticleBeforeAnswer);
    $('expandVariantsCheckbox').checked = Boolean(appState.data.settings.expandLiteralVariants);

    renderHeaderIndicators();

    ['errors', 'bookmarks', 'settings'].forEach(st => {
      $(`subtab-${st}`).classList.toggle('hidden', appState.reviewSubtab !== st);
    });
    document.querySelectorAll('#reviewSubtabs .subtab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.subtab === appState.reviewSubtab);
    });

    if (appState.reviewSubtab === 'errors') renderErrorsList();
    if (appState.reviewSubtab === 'bookmarks') renderBookmarksList();
  }

  function renderErrorsList() {
    const listEl = $('errorsList');
    const items = appState.data.errorNotebook.map(id => getQuestionById(id)).filter(Boolean);
    $('trainAllErrorsBtn').disabled = items.length === 0;
    listEl.innerHTML = '';

    if (items.length === 0) {
      listEl.innerHTML = '<div class="empty-state"><strong>Caderno de Erros zerado! 🎉</strong><p>Toda questão que você errar entra automaticamente aqui até você acertar.</p></div>';
      return;
    }

    for (const q of items) {
      const el = document.createElement('div');
      el.className = 'review-item';
      el.innerHTML = `
        <div class="review-item-head">
          <div>
            <span class="badge badge-law">${escapeHtml(q.law)}</span>
            <span class="badge badge-articles">${escapeHtml(q.articleRef)}</span>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" data-action="clear-error" data-qid="${escapeHtml(q.id)}">✓ Dominada</button>
        </div>
        <p class="review-item-text">${escapeHtml(q.statement)}</p>
        <div style="font-size:12px; color:var(--text-muted);">
          <strong>Gabarito:</strong> ${q.answer ? 'CERTO' : 'ERRADO'} • ${escapeHtml(q.trapType || '')}
        </div>
      `;
      listEl.appendChild(el);
    }
  }

  function renderBookmarksList() {
    const listEl = $('bookmarksList');
    const items = appState.data.bookmarks.map(id => getQuestionById(id)).filter(Boolean);
    $('trainBookmarksBtn').disabled = items.length === 0;
    listEl.innerHTML = '';

    if (items.length === 0) {
      listEl.innerHTML = '<div class="empty-state"><strong>Nenhuma favorita ainda</strong><p>Clique em "☆ Salvar" durante o treino para marcar artigos difíceis.</p></div>';
      return;
    }

    for (const q of items) {
      const el = document.createElement('div');
      el.className = 'review-item';
      el.innerHTML = `
        <div class="review-item-head">
          <div>
            <span class="badge badge-law">${escapeHtml(q.law)}</span>
            <span class="badge badge-articles">${escapeHtml(q.articleRef)}</span>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" data-action="remove-bookmark" data-qid="${escapeHtml(q.id)}">Remover</button>
        </div>
        <p class="review-item-text">${escapeHtml(q.statement)}</p>
      `;
      listEl.appendChild(el);
    }
  }

  function startErrorsSession() {
    const qs = appState.data.errorNotebook.map(id => getQuestionById(id)).filter(Boolean);
    if (qs.length === 0) {
      showToast('Seu Caderno de Erros está limpo! 🎉');
      return;
    }
    startQuizSession({
      title: `Caderno de Erros (${qs.length})`,
      mode: 'errors',
      questions: applySessionLimit(shuffle(qs))
    });
  }

  function startBookmarksSession() {
    const qs = appState.data.bookmarks.map(id => getQuestionById(id)).filter(Boolean);
    if (qs.length === 0) {
      showToast('Nenhuma questão favoritada.');
      return;
    }
    startQuizSession({
      title: `Favoritas ⭐ (${qs.length})`,
      mode: 'bookmarks',
      questions: applySessionLimit(shuffle(qs))
    });
  }

  function exportBackup() {
    const payload = JSON.stringify(appState.data, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lei-seca-trt23-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Backup exportado com sucesso!');
  }

  function handleImportFile(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        appState.data = Storage.mergeWithDefaults(parsed);
        appState.expandedVariantCache = null;
        await persist();
        applyTheme();
        renderMetas();
        renderReview();
        showToast('✅ Backup restaurado com sucesso!');
      } catch (_) {
        showToast('Arquivo JSON inválido.');
      }
      event.target.value = '';
    };
    reader.readAsText(file);
  }

  /* ---------- Event Wiring ---------- */
  function bindEvents() {
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    $('themeToggleBtn').addEventListener('click', toggleTheme);
    $('settingsThemeBtn').addEventListener('click', toggleTheme);

    // Cloud Sync UI events
    $('cloudSyncPill').addEventListener('click', () => {
      if (CloudSync && CloudSync.isConfigured()) {
        runCloudSync(true);
      } else {
        appState.reviewSubtab = 'settings';
        switchTab('review');
        showToast('Cole sua chave do GitHub abaixo para sincronizar PC ↔ iPhone!');
      }
    });

    $('connectCloudSyncBtn').addEventListener('click', async () => {
      const token = $('syncTokenInput').value.trim();
      if (!token) {
        showToast('Cole a chave gerada no GitHub (começa com ghp_ ou github_pat_).');
        return;
      }
      CloudSync.setToken(token);
      $('syncTokenInput').value = '';
      const ok = await runCloudSync(true);
      if (!ok) {
        CloudSync.disconnect();
        renderCloudSyncUI();
      }
    });

    $('manualSyncNowBtn').addEventListener('click', () => runCloudSync(true));
    $('disconnectCloudSyncBtn').addEventListener('click', () => {
      if (!global.confirm('Desconectar a sincronização neste aparelho? Seus dados locais serão mantidos.')) return;
      CloudSync.disconnect();
      appState.syncStatus = 'idle';
      appState.lastSyncAt = null;
      renderCloudSyncUI();
      showToast('Sincronização desconectada neste aparelho.');
    });

    // Ao voltar para a aba, focar a janela ou reconectar à internet, puxa progresso da nuvem
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && CloudSync && CloudSync.isConfigured()) {
        runCloudSync(false);
      }
    });
    window.addEventListener('focus', () => {
      if (CloudSync && CloudSync.isConfigured()) runCloudSync(false);
    });
    window.addEventListener('online', () => {
      if (CloudSync && CloudSync.isConfigured()) runCloudSync(false);
    });
    // Polling leve a cada 15s enquanto a tela estiver visível (permite ver PC ↔ iPhone ao vivo!)
    setInterval(() => {
      if (document.visibilityState === 'visible' && CloudSync && CloudSync.isConfigured()) {
        runCloudSync(false);
      }
    }, 15000);

    $('dailySrsBtn').addEventListener('click', startDailySrsSession);
    $('reviewTabSrsBtn').addEventListener('click', startDailySrsSession);
    $('trainReadMetasBtn').addEventListener('click', startTrainReadMetas);
    $('trainTecPriorityBtn').addEventListener('click', startTecPrioritySession);
    $('quickErrorsBtn').addEventListener('click', startErrorsSession);
    $('resumeSessionBtn').addEventListener('click', () => {
      if (restoreSavedSessionIfAny()) {
        switchTab('quiz');
      }
    });
    $('discardSessionBtn').addEventListener('click', async () => {
      appState.session = null;
      appState.data.activeSession = null;
      await persist();
      renderMetas();
      showToast('Sessão encerrada (suas questões já acertadas continuam salvas!).');
    });

    $('sessionSizeSelect').addEventListener('change', async (e) => {
      appState.data.settings.sessionSize = Number(e.target.value);
      await persist();
      showToast(e.target.value === '0' ? 'Treino configurado para TODAS as questões do banco!' : `Treino configurado para até ${e.target.value} questões.`);
    });

    $('metaSearchInput').addEventListener('input', (e) => {
      appState.searchQuery = e.target.value;
      renderMetas();
    });

    $('cargoFilterSelect').addEventListener('change', (e) => {
      appState.cargoFilter = e.target.value;
      renderMetas();
    });

    $('metaFilterBar').addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      appState.metaFilter = chip.dataset.filter;
      appState.searchQuery = '';
      $('metaSearchInput').value = '';
      document.querySelectorAll('#metaFilterBar .chip').forEach(c => c.classList.toggle('active', c === chip));
      renderMetas();
    });

    $('metasList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      const metaId = btn.dataset.metaId;
      if (action === 'toggle-read') toggleMetaRead(metaId);
      if (action === 'toggle-rev') toggleMetaRev(metaId);
      if (action === 'train-meta') startMetaSession(metaId);
      if (action === 'expand-meta') openExpandMeta(metaId);
      if (action === 'delete-meta') deleteCustomMeta(metaId);
    });

    $('quizGoMetasBtn').addEventListener('click', () => switchTab('metas'));
    $('quizGoPasteBtn').addEventListener('click', () => switchTab('paste'));
    $('quizExitBtn').addEventListener('click', () => switchTab('metas'));
    $('btnCerto').addEventListener('click', () => submitAnswer(true));
    $('btnErrado').addEventListener('click', () => submitAnswer(false));
    $('nextQuestionBtn').addEventListener('click', nextQuestion);
    $('qBookmarkBtn').addEventListener('click', toggleBookmarkCurrent);

    $('retryMissedBtn').addEventListener('click', () => {
      if (!appState.session || appState.session.missedQuestions.length === 0) return;
      startQuizSession({
        title: `Reforço — ${appState.session.title}`,
        mode: 'retry',
        questions: shuffle(appState.session.missedQuestions)
      });
    });
    $('retrySessionBtn').addEventListener('click', () => {
      if (!appState.session) return;
      startQuizSession({
        title: appState.session.title,
        mode: appState.session.mode,
        questions: shuffle(appState.session.questions)
      });
    });
    $('summaryBackMetasBtn').addEventListener('click', () => switchTab('metas'));

    // Auto TEC Error Topic Matcher
    $('tecTopicInput').addEventListener('input', updateAutoTopicMatch);
    $('tecQuickSuggestions').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-topic]');
      if (!btn) return;
      $('tecTopicInput').value = btn.dataset.topic;
      updateAutoTopicMatch();
    });
    $('autoCreateTecBtn').addEventListener('click', saveAutoMatchedTecError);

    // Manual Expand Bank
    $('pasteTargetMeta').addEventListener('change', toggleNewMetaFields);
    $('captureTabBtn').addEventListener('click', captureFromActiveTab);
    $('loadSampleBtn').addEventListener('click', () => {
      $('pasteTargetMeta').value = '__new__';
      toggleNewMetaFields();
      $('pasteSourceType').value = 'Súmula TST';
      $('pasteMetaTitle').value = 'TEC — Minutos residuais, Férias e Prazos CLT';
      $('pasteLawName').value = 'CLT + Súmula 366 TST';
      $('pasteTextarea').value = SAMPLE_TEC_TEXT;
      updateLivePreview();
      showToast('Exemplo oficial carregado! Clique em "Salvar no Banco e Treinar".');
    });
    $('clearPasteBtn').addEventListener('click', () => {
      $('pasteTextarea').value = '';
      $('pasteMetaTitle').value = '';
      $('pasteLawName').value = '';
      updateLivePreview();
    });
    $('pasteTextarea').addEventListener('input', updateLivePreview);
    $('generateAndTrainBtn').addEventListener('click', () => handlePasteGenerate(false));
    $('generateAndSaveBtn').addEventListener('click', () => handlePasteGenerate(true));

    // Review
    $('reviewSubtabs').addEventListener('click', (e) => {
      const btn = e.target.closest('.subtab-btn');
      if (!btn) return;
      appState.reviewSubtab = btn.dataset.subtab;
      renderReview();
    });
    $('trainAllErrorsBtn').addEventListener('click', startErrorsSession);
    $('trainBookmarksBtn').addEventListener('click', startBookmarksSession);

    $('errorsList').addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-action="clear-error"]');
      if (!btn) return;
      appState.data.errorNotebook = appState.data.errorNotebook.filter(id => id !== btn.dataset.qid);
      await persist();
      renderReview();
      showToast('Removida do Caderno de Erros!');
    });

    $('bookmarksList').addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-action="remove-bookmark"]');
      if (!btn) return;
      appState.data.bookmarks = appState.data.bookmarks.filter(id => id !== btn.dataset.qid);
      await persist();
      renderReview();
    });

    $('hideArticleCheckbox').addEventListener('change', async (e) => {
      appState.data.settings.hideArticleBeforeAnswer = e.target.checked;
      await persist();
      showToast(e.target.checked ? 'Modo simulado ativado!' : 'Referência visível durante o treino.');
    });

    $('expandVariantsCheckbox').addEventListener('change', async (e) => {
      appState.data.settings.expandLiteralVariants = e.target.checked;
      appState.expandedVariantCache = null;
      await persist();
      renderMetas();
      showToast(e.target.checked ? 'Banco ampliado ativado (variações literais oficiais)!' : 'Mostrando apenas questões-base.');
    });

    $('exportBackupBtn').addEventListener('click', exportBackup);
    $('importBackupBtn').addEventListener('click', () => $('importFileInput').click());
    $('importFileInput').addEventListener('change', handleImportFile);
    $('resetProgressBtn').addEventListener('click', async () => {
      if (!global.confirm('Deseja zerar suas estatísticas e marcações 1ª L./REV.? Seus bancos ampliados serão mantidos.')) {
        return;
      }
      appState.data.questionStats = {};
      appState.data.errorNotebook = [];
      appState.data.completedMetas = {};
      appState.data.reviewedMetas = {};
      appState.data.activeSession = null;
      appState.session = null;
      appState.data.streak = { count: 0, lastStudyDate: null };
      await persist();
      renderReview();
      renderMetas();
      showToast('Progresso zerado.');
    });

    document.addEventListener('keydown', (e) => {
      if (appState.activeTab !== 'quiz' || !appState.session) return;
      const tag = (e.target && e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (appState.session.index >= appState.session.questions.length) return;

      const key = e.key.toLowerCase();
      if (!appState.session.answered) {
        if (key === 'c' || e.key === 'ArrowLeft') { e.preventDefault(); submitAnswer(true); }
        else if (key === 'e' || e.key === 'ArrowRight') { e.preventDefault(); submitAnswer(false); }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        nextQuestion();
      }
      if (key === 'f') { e.preventDefault(); toggleBookmarkCurrent(); }
    });
  }

  /* ---------- Bootstrap ---------- */
  async function init() {
    appState.data = await Storage.loadState();
    applyTheme();
    setupEnvironment();
    populateTargetMetaSelect();
    bindEvents();
    renderMetas();
    renderCloudSyncUI();
    loadRadarData();

    // Sincronização automática na abertura do app se já estiver pareado
    if (CloudSync && CloudSync.isConfigured()) {
      runCloudSync(false);
    }

    const pending = await Storage.consumePendingCapture();
    if (pending && pending.text) {
      applyCapturedText(pending.text, pending.title);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})(window);
