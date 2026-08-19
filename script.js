// Passo 2: Teste de carregamento
console.log("Funcionou!");

// Passo 3: Manipulação do DOM (Alterando o h1)
const elementoNome = document.querySelector("#nome-usuario");
elementoNome.textContent = "Olá! Seja bem-vindo(a) ao meu Perfil";

// Passo 5 & 6: Alternância de tema (Dark Mode)
const botaoTema = document.querySelector("#btn-tema");
botaoTema.addEventListener("click", () => {
  document.body.classList.toggle("modo-escuro");
});

// Desafio 1: Efeito de escala na Foto de Perfil
const fotoPerfil = document.querySelector("#foto-perfil");

fotoPerfil.addEventListener("mouseover", () => {
  fotoPerfil.style.transform = "scale(1.1)";
});

fotoPerfil.addEventListener("mouseout", () => {
  fotoPerfil.style.transform = "scale(1)";
});

// Desafio 2: Relógio em Tempo Real
const painelRelogio = document.querySelector("#relogio");

function atualizarRelogio() {
  const agora = new Date();
  painelRelogio.textContent = agora.toLocaleTimeString("pt-BR");
}

atualizarRelogio(); // Execução imediata para evitar atraso visual inicial
setInterval(atualizarRelogio, 1000);