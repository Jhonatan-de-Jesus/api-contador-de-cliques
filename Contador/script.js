// Primeiro guardamos o número de cliques em uma variável

let cliques = 0;

// Depois Pegamos os elementos da página pelo id

const contador = document.getElementById("contador");
const mensagem = document.getElementById("mensagem");
const botaoClique = document.getElementById("botao-clique");
const botaoZerar = document.getElementById("botao-zerar");

// Função que atualiza o que aparece na tela
function atualizarTela() {
  contador.textContent = cliques;

  if (cliques === 0) {
    mensagem.textContent = "Você ainda não clicou";
  } else if (cliques === 1) {
    mensagem.textContent = "Você clicou 1 vez";
  } else {
    mensagem.textContent = "Você clicou " + cliques + " vezes";
  }
}

// Quando clicar no botão, soma 1 e atualiza a tela
botaoClique.addEventListener("click", function () {
  cliques = cliques + 1;
  atualizarTela();
});


// 5. Quando clicar em zerar, volta para 0
botaoZerar.addEventListener("click", function () {
  cliques = 0;
  atualizarTela();
});