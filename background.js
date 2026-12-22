/* ==========================================================================
   Lei Seca Flash — Chrome / Edge Extension Background Service Worker (MV3)
   ========================================================================== */

const CONTEXT_MENU_ID = 'lei-seca-flash-train-selection';

function setupExtensionHooks() {
  // Faz o clique no ícone da extensão abrir diretamente o Painel Lateral
  if (chrome.sidePanel && chrome.sidePanel.setPanelBehavior) {
    chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch(() => {});
  }

  // Menu de contexto ao selecionar artigos no Planalto ou qualquer página web
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: CONTEXT_MENU_ID,
      title: '⚡ Treinar seleção no Lei Seca Flash',
      contexts: ['selection']
    });
  });
}

chrome.runtime.onInstalled.addListener(setupExtensionHooks);
chrome.runtime.onStartup.addListener(setupExtensionHooks);

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId !== CONTEXT_MENU_ID || !info.selectionText) return;

  const payload = {
    text: info.selectionText.trim(),
    title: (tab && tab.title) || 'Trecho selecionado',
    timestamp: Date.now()
  };

  // Salva para caso o painel lateral esteja abrindo agora
  chrome.storage.local.set({ pendingCapture: payload }, () => {
    // Abre o painel lateral na aba atual (Chrome 116+ / Edge)
    if (chrome.sidePanel && chrome.sidePanel.open && tab && tab.id) {
      chrome.sidePanel.open({ tabId: tab.id }).catch(() => {});
    }

    // Se o painel já estiver aberto, entrega imediatamente
    chrome.runtime.sendMessage({
      type: 'CAPTURED_SELECTION',
      text: payload.text,
      title: payload.title
    }).catch(() => {});
  });
});
