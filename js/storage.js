/* ==========================================================================
   Lei Seca Flash — Camada de Armazenamento Unificada
   Funciona tanto em Chrome Extension (chrome.storage.local) quanto em Web/PWA (localStorage)
   ========================================================================== */

(function (global) {
  'use strict';

  const STORAGE_KEY = 'lei_seca_flash_state_v1';

  const DEFAULT_STATE = {
    completedMetas: {},     // { [metaId]: timestamp } — 1ª Leitura (1ª L.)
    uncompletedMetas: {},   // { [metaId]: timestamp } — tombstones para sincronizar desmarcação
    reviewedMetas: {},      // { [metaId]: timestamp } — Revisão (REV.)
    unreviewedMetas: {},    // { [metaId]: timestamp } — tombstones para sincronizar desmarcação REV.
    questionStats: {},      // { [qId]: { correct: number, wrong: number, lastResult: boolean, lastAt: number } }
    errorNotebook: [],      // string[] of question IDs
    bookmarks: [],          // string[] of question IDs
    customMetas: [],        // Meta[] (inclui Cadernos de Erros do TEC)
    customQuestions: [],    // Question[] (banco expansível do usuário por assunto/meta)
    activeSession: null,    // { title, mode, metaId, questionIds, index, hits, misses, missedIds, updatedAt }
    streak: {
      count: 0,
      lastStudyDate: null // 'YYYY-MM-DD'
    },
    settings: {
      theme: 'light',
      hideArticleBeforeAnswer: true,
      sessionSize: 30,
      expandLiteralVariants: true
    }
  };

  function hasChromeStorage() {
    return typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local;
  }

  function cloneDefault() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function mergeWithDefaults(raw) {
    const base = cloneDefault();
    if (!raw || typeof raw !== 'object') return base;
    return {
      completedMetas: raw.completedMetas && typeof raw.completedMetas === 'object' ? raw.completedMetas : {},
      uncompletedMetas: raw.uncompletedMetas && typeof raw.uncompletedMetas === 'object' ? raw.uncompletedMetas : {},
      reviewedMetas: raw.reviewedMetas && typeof raw.reviewedMetas === 'object' ? raw.reviewedMetas : {},
      unreviewedMetas: raw.unreviewedMetas && typeof raw.unreviewedMetas === 'object' ? raw.unreviewedMetas : {},
      questionStats: raw.questionStats && typeof raw.questionStats === 'object' ? raw.questionStats : {},
      errorNotebook: Array.isArray(raw.errorNotebook) ? raw.errorNotebook : [],
      bookmarks: Array.isArray(raw.bookmarks) ? raw.bookmarks : [],
      customMetas: Array.isArray(raw.customMetas) ? raw.customMetas : [],
      customQuestions: Array.isArray(raw.customQuestions) ? raw.customQuestions : [],
      activeSession: raw.activeSession && typeof raw.activeSession === 'object' && Array.isArray(raw.activeSession.questionIds)
        ? raw.activeSession
        : null,
      streak: raw.streak && typeof raw.streak === 'object'
        ? { count: Number(raw.streak.count) || 0, lastStudyDate: raw.streak.lastStudyDate || null }
        : base.streak,
      settings: {
        theme: raw.settings && raw.settings.theme === 'dark' ? 'dark' : 'light',
        hideArticleBeforeAnswer: raw.settings && typeof raw.settings.hideArticleBeforeAnswer === 'boolean' ? raw.settings.hideArticleBeforeAnswer : true,
        sessionSize: raw.settings && typeof raw.settings.sessionSize === 'number' ? raw.settings.sessionSize : 30,
        expandLiteralVariants: raw.settings && typeof raw.settings.expandLiteralVariants === 'boolean' ? raw.settings.expandLiteralVariants : true
      }
    };
  }

  async function loadState() {
    if (hasChromeStorage()) {
      return new Promise((resolve) => {
        chrome.storage.local.get([STORAGE_KEY], (result) => {
          if (chrome.runtime && chrome.runtime.lastError) {
            resolve(loadFromLocalStorage());
            return;
          }
          if (result && result[STORAGE_KEY]) {
            resolve(mergeWithDefaults(result[STORAGE_KEY]));
          } else {
            resolve(loadFromLocalStorage());
          }
        });
      });
    }
    return loadFromLocalStorage();
  }

  function loadFromLocalStorage() {
    try {
      const text = global.localStorage.getItem(STORAGE_KEY);
      if (!text) return cloneDefault();
      return mergeWithDefaults(JSON.parse(text));
    } catch (_) {
      return cloneDefault();
    }
  }

  async function saveState(state) {
    const clean = mergeWithDefaults(state);
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
    } catch (_) {
      // Ignore quota errors in restricted contexts
    }
    if (hasChromeStorage()) {
      return new Promise((resolve) => {
        chrome.storage.local.set({ [STORAGE_KEY]: clean }, () => resolve());
      });
    }
  }

  async function consumePendingCapture() {
    if (!hasChromeStorage()) return null;
    return new Promise((resolve) => {
      chrome.storage.local.get(['pendingCapture'], (res) => {
        if (res && res.pendingCapture && res.pendingCapture.text) {
          const payload = res.pendingCapture;
          chrome.storage.local.remove(['pendingCapture'], () => resolve(payload));
        } else {
          resolve(null);
        }
      });
    });
  }

  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function updateStreak(state) {
    const today = getTodayISO();
    if (state.streak.lastStudyDate === today) {
      return state;
    }
    if (state.streak.lastStudyDate) {
      const prev = new Date(state.streak.lastStudyDate + 'T00:00:00');
      const curr = new Date(today + 'T00:00:00');
      const diffDays = Math.round((curr - prev) / 86400000);
      if (diffDays === 1) {
        state.streak.count += 1;
      } else {
        state.streak.count = 1;
      }
    } else {
      state.streak.count = 1;
    }
    state.streak.lastStudyDate = today;
    return state;
  }

  global.LeiSeca = global.LeiSeca || {};
  global.LeiSeca.Storage = {
    loadState,
    saveState,
    consumePendingCapture,
    updateStreak,
    mergeWithDefaults,
    cloneDefault,
    hasChromeStorage
  };
})(window);
