const mesAtual = new Date().toISOString().slice(0,7);
let dados = JSON.parse(localStorage.getItem(mesAtual)) || [];
let chart;

/* ===== MODO ESCURO ===== */
function toggleDark() {
  document.body.classList.toggle("dark");
  localStorage.setItem("modo", document.body.classList.contains("dark"));
}

if (localStorage.getItem("modo") === "true") {
  document.body.classList.add("dark");
}

/* ===== SISTEMA FINANCEIRO ===== */
function adicionar() {
  dados.push({
    desc: descricao.value,
    valor: Number(valor.value),
    cat: categoria.value,
    tipo: tipo.value
  });
  salvar();
}

function excluir(index) {
  dados.splice(index, 1);
  salvar();
}

function salvar() {
  localStorage.setItem(mesAtual, JSON.stringify(dados));
  atualizar();
}

function atualizar() {
  let receitas = 0;
  let despesas = 0;

  let mapa = { receita: {}, despesa: {} };
  lista.innerHTML = "";

  dados.forEach((i, idx) => {
    i.tipo === "receita" ? receitas += i.valor : despesas += i.valor;
    mapa[i.tipo][i.cat] = (mapa[i.tipo][i.cat] || 0) + i.valor;

    lista.innerHTML += `
      <li>
        ${i.desc} - ${i.cat} - R$ ${i.valor.toFixed(2)}
        <button onclick="excluir(${idx})">X</button>
      </li>`;
  });

  totalReceitas.innerText = `R$ ${receitas.toFixed(2)}`;
  totalDespesas.innerText = `R$ ${despesas.toFixed(2)}`;
  saldo.innerText = `R$ ${(receitas - despesas).toFixed(2)}`;

  gerarGrafico(mapa);
}

function gerarGrafico(mapa) {
  if (chart) chart.destroy();

  const labels = [];
  const valores = [];
  const cores = {
    Alimentação: "#ff6384",
    Moradia: "#36a2eb",
    Transporte: "#ffcd56",
    Lazer: "#4bc0c0",
    Salário: "#2ecc71",
    Outros: "#9966ff"
  };

  Object.entries(mapa).forEach(([tipo, cats]) => {
    Object.entries(cats).forEach(([cat, val]) => {
      labels.push(`${tipo} - ${cat}`);
      valores.push(val);
    });
  });

  chart = new Chart(grafico, {
    type: "doughnut",
    data: {
      labels,
      datasets: [{
        data: valores,
        backgroundColor: labels.map(l => cores[l.split(" - ")[1]] || "#999")
      }]
    }
  });
}

atualizar();
