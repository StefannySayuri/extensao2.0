// background.js (Este bloco já está no seu arquivo e está correto)
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "SET_TEXTO_SELECIONADO") {
    chrome.storage.local.set({ textoSelecionado: request.text });
    return true; 
  }
});