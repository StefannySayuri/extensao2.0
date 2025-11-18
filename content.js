// content.js (CORRIGIDO)

document.addEventListener("mouseup", () => {
  const selectedText = window.getSelection().toString().trim();
  if (selectedText) {
    // CORREÇÃO: Envia o texto via mensagem. O background.js salvará no storage.
    chrome.runtime.sendMessage({
      action: "SET_TEXTO_SELECIONADO",
      text: selectedText
    }, () => {
        // Callback para diagnosticar problemas de comunicação
        if (chrome.runtime.lastError) {
            console.error("Erro ao enviar mensagem para o Service Worker:", chrome.runtime.lastError.message);
        }
    });
  }
});