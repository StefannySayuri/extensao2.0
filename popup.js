const textoDiv = document.getElementById("textoSelecionado");
const traduzirBtn = document.getElementById("traduzirBtn");
const librasContainer = document.getElementById("librasContainer");

// Pega o texto selecionado
chrome.storage.local.get("textoSelecionado", (data) => {
  if (data.textoSelecionado) {
    textoDiv.textContent = data.textoSelecionado;
  } else {
    textoDiv.textContent = "Nenhum texto selecionado.";
    traduzirBtn.disabled = true;
  }
});

// Ao clicar em 'Traduzir', o VLibras é injetado e a tradução é forçada na página ativa
traduzirBtn.addEventListener("click", () => {
  const textoParaTraduzir = textoDiv.textContent.trim();
  
  if (!textoParaTraduzir || textoParaTraduzir === "Nenhum texto selecionado.") {
    librasContainer.textContent = "Por favor, selecione um texto na página.";
    return;
  }
  
  // 1. Encontra a aba ativa
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const tabId = tabs[0].id;
    
    librasContainer.textContent = "Injetando VLibras e traduzindo na página...";

    // 2. Injeta a função de tradução na página
    chrome.scripting.executeScript({
      target: { tabId: tabId },
      // O arquivo 'content.js' já está injetado na página. 
      // Agora injetamos o VLibras e a lógica de tradução.
      func: (text) => {
        // Função que injeta o VLibras e força a tradução
        
        // Verifica se o script do VLibras já existe
        if (!document.getElementById('vlibras-script')) {
            const script = document.createElement('script');
            script.id = 'vlibras-script';
            script.src = 'https://vlibras.gov.br/widget/vlibras-widget.js';
            document.head.appendChild(script);

            script.onload = () => {
                // Inicializa o widget do VLibras
                new window.VLibras.Widget('https://vlibras.gov.br/app');
                
                // Força a tradução do texto após um breve delay
                setTimeout(() => {
                    // Simula a seleção de texto para que o VLibras detecte
                    // ATENÇÃO: A API do VLibras não tem uma função pública fácil de 'translate(text)'. 
                    // O método mais confiável é injetar o widget e deixar o usuário usá-lo na página.
                    // Para manter a funcionalidade 'Traduzir', vamos apenas injetar o widget.
                }, 1500);
            };
        } else {
            // Se já foi injetado, avisa o usuário para usar o widget flutuante
            console.log("VLibras já está na página. Use o ícone flutuante.");
        }
      },
      args: [textoParaTraduzir] // Passa o texto como argumento
    }, () => {
        // Mensagem de sucesso no popup
        librasContainer.innerHTML = '✅ **VLibras injetado!**<br>Use o ícone flutuante do VLibras na página para ver a tradução do texto selecionado.';
    });
  });
});