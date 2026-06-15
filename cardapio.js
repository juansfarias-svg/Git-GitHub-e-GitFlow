const cardapio = [
  { nome: 'Milkshake 500ml', preco: 10.90, categoria: 'Bebidas' },
  { nome: 'X-Burguer', preco: 18.90, categoria: 'Lanches' },
  { nome: 'X-Bacon', preco: 21.90, categoria: 'Lanches' },
  { nome: 'Combo Família', preco: 45.90, categoria: 'Combos' },
  { nome: 'Batata Frita M', preco: 8.90, categoria: 'Acompanhamentos' }
];

function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function renderizarCardapio() {
  const lista = document.getElementById('lista-cardapio');
  if (!lista) return;

  lista.innerHTML = cardapio.map(item => `
    <article class="card">
      <h3>${item.nome}</h3>
      <p>${item.categoria}</p>
      <strong>${formatarPreco(item.preco)}</strong>
      <br><br>
      <button onclick="pedir('${item.nome}')">Pedir</button>
    </article>
  `).join('');
}

function pedir(nome) {
  alert(`Pedido selecionado: ${nome}`);
}

renderizarCardapio();
