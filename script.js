// Função para detalhar o Hardware
function explicar(componente) {
    const painel = document.getElementById('painel-hardware');
    
    if (componente === 'cpu') {
        painel.innerHTML = "<strong>Processador (CPU):</strong> É o 'cérebro' do computador. Ele realiza todos os cálculos matemáticos e lógicos necessários para rodar os seus programas.";
    } else if (componente === 'ram') {
        painel.innerHTML = "<strong>Memória RAM:</strong> É a memória de curto prazo. Guarda os arquivos e apps abertos no momento para o processador acessá-los instantaneamente. Apaga tudo quando desliga.";
    } else if (componente === 'hd') {
        painel.innerHTML = "<strong>Armazenamento (HD/SSD):</strong> É a memória de longo prazo. Guarda suas fotos, sistemas e arquivos permanentemente, mesmo com o computador desligado.";
    }
}

// Função para simular o impulso elétrico (Linguagem Binária)
let estadoLigado = false;

function alternarBinario() {
    const status = document.getElementById('status-binario');
    const botao = document.getElementById('btn-binario');
    
    estadoLigado = !estadoLigado;
    
    if (estadoLigado) {
        status.textContent = "STATUS: LIGADO (1)";
        status.className = "ligado";
        botao.textContent = "Desligar Impulso";
    } else {
        status.textContent = "STATUS: DESLIGADO (0)";
        status.className = "desligado";
        botao.textContent = "Simular Impulso Elétrico";
    }
}

let a = document.getElementById("pfinal")
a.textContent = "Ola mundo"