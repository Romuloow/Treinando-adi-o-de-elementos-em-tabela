// ! Iniciar mini projeto
dados = [];

document.addEventListener("click", (e) => {
  const el = e.target;
  if (el.classList.contains("adicionar")) {
    alert("Foi");
  }
});

function criarDado(nome, idade, estado) {
  dados.push({ nome, idade, estado });
}

function mostrarTabela(dados) {
  const tabela = document.createElement("table");
}
