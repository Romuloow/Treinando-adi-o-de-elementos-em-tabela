dados = [];
const divErro = document.querySelector(".erros");

document.addEventListener("click", (e) => {
  const el = e.target;
  if (el.classList.contains("adicionar")) {
    divErro.innerText = "";
    const nome = document.querySelector(".nome");
    const idade = document.querySelector(".idade");
    const estado = document.querySelector(".estado");
    const verificacao = verificaErro(nome, idade, estado);

    if (verificacao.erro) {
      mostraErros(verificacao.erros);
    } else {
      criarDado(nome.value, idade.value, estado.value);
      mostrarTabela(dados);
    }
  }
});

function verificaErro(nome, idade, estado) {
  const erros = [];

  // está vazio?
  if (nome.value === "" || idade.value === "" || estado.value === "") {
    erros.push("[ERRO] Preencha todos os campos corretamente.");
    return {
      erro: true,
      erros: erros,
    };
  }

  if (nome.value.length < 3) {
    erros.push("- [NOME O nome precisa ter pelo menos 3 letras");
  }
  if (!isNaN(nome.value)) {
    erros.push("- [NOME] O nome não pode ser um número.");
  }

  if (isNaN(idade.value)) {
    erros.push("- [IDADE] A idade precisa ser um número.");
  }
  if (Number(idade.value) < 1 || Number(idade.value) > 120) {
    erros.push("- [IDADE] A idade precisa ser maior que 0 e menor que 120");
  }

  if (estado.value.length !== 2) {
    erros.push("- [ESTADO] O estado precisa ter 2 letras.");
  }
  if (!isNaN(estado.value)) {
    erros.push("- [ESTADO] O estado não pode ser um número.");
  }

  if (erros.length > 0) {
    return {
      erro: true,
      erros: erros,
    };
  } else {
    return {
      erro: false,
    };
  }
}

function mostraErros(listaErros) {
  for (erro of listaErros) {
    const p = document.createElement("p");
    p.innerText = erro;
    divErro.appendChild(p);
  }
}

function criarDado(nome, idade, estado) {
  dados.push({ nome, idade, estado });
}

function mostrarTabela(dados) {
  const resultado = document.querySelector(".resultado");
  const titulo = document.createElement("h2");
  titulo.innerText = "TABELA";
  resultado.innerHTML = "";
  resultado.appendChild(titulo);
  const tabela = document.createElement("table");
  tabela.classList.add("tabela");
  const header = document.createElement("tr");

  for (let dado of Object.keys(dados[0])) {
    let th = document.createElement("th");
    th.innerText = dado.toUpperCase();
    header.appendChild(th);
  }

  tabela.appendChild(header);

  for (let dado of dados) {
    const tr = document.createElement("tr");
    let td = document.createElement("td");
    td.innerText = dado["nome"];
    tr.appendChild(td);

    td = document.createElement("td");
    td.innerText = dado["idade"];
    tr.appendChild(td);

    td = document.createElement("td");
    td.innerText = dado["estado"];
    tr.appendChild(td);
    tabela.appendChild(tr);
  }

  resultado.appendChild(tabela);
}
