const usuarioCorreto = "schulz45";
const senhaCorreta = "Dagoberto45";

function fazerLogin() {
  const usuario = document.getElementById("usuario").value;
  const senha = document.getElementById("senha").value;

  if (usuario === usuarioCorreto && senha === senhaCorreta) {
    localStorage.setItem("logado", "true");
    mostrarApp();
  } else {
    document.getElementById("erro").innerText = "Usuário ou senha incorretos";
  }
}

function mostrarApp() {
  document.getElementById("login").style.display = "none";
  document.getElementById("app").style.display = "block";
}

function logout() {
  localStorage.removeItem("logado");
  location.reload();
}

if (localStorage.getItem("logado") === "true") {
  mostrarApp();
}

let dados = JSON.parse(localStorage.getItem("financeiro")) || [];

function salvar() {
  localStorage.setItem("financeiro", JSON.stringify(dados));
}

function abrirModal() {
  document.getElementById("modal").style.display = "flex";
}

function fecharModal() {
  document.getElementById("modal").style.display = "none";
}

function adicionar() {
  const descricao = document.getElementById("descricao").value;
  const valor = parseFloat(document.getElementById("valor").value);
  const data = document.getElementById("data").value;
  const tipo = document.getElementById("tipo").value;

  if (!descricao || !valor || !data) {
    alert("Preencha todos os campos");
    return;
  }

  dados.push({ descricao, valor, data, tipo, pago: false });
  salvar();
  fecharModal();
  atualizar();
}

function marcarPago(index) {
  dados[index].pago = true;
  salvar();
  atualizar();
}

function atualizar() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";
  let saldo = 0;
  const hoje = new Date();

  dados.forEach((item, index) => {

    if (!item.pago) {
      if (item.tipo === "receber") saldo += item.valor;
      else saldo -= item.valor;
    }

    const dataVenc = new Date(item.data);
    const diff = Math.ceil((dataVenc - hoje) / (1000 * 60 * 60 * 24));

    let cor = "#22c55e";
    if (diff < 0) cor = "#ef4444";
    else if (diff === 0) cor = "#f59e0b";

    const li = document.createElement("li");

    li.innerHTML = `
      <div style="display:flex; align-items:center;">
        <div class="bolinha" style="background:${cor}"></div>
        <div>
          <strong>${item.descricao}</strong><br>
          <small>${item.data}</small>
        </div>
      </div>
      <div>
        <div class="${item.tipo === 'receber' ? 'valor-receber' : 'valor-pagar'} ${item.pago ? 'pago' : ''}">
          ${item.tipo === 'receber' ? '+' : '-'} R$ ${item.valor.toFixed(2)}
        </div>
        ${!item.pago ? `<button onclick="marcarPago(${index})" style="margin-top:5px;">Pagar</button>` : ""}
      </div>
    `;

    lista.appendChild(li);
  });

  document.getElementById("saldo").innerText =
    "R$ " + saldo.toFixed(2);
}

atualizar();