let total = 0;
limpar()

function adicionar() {
  let selectProduto = document.getElementById("produto");
  let valorSelecionado = selectProduto.value;

  let nomeProduto = valorSelecionado.split(" - R$")[0];
  let valorProduto = parseFloat(valorSelecionado.split(" - R$")[1]);

  let quantidade = parseInt(document.getElementById("quantidade").value);

  if (isNaN(quantidade) || quantidade <= 0) {
    alert("Informe uma quantidade válida!");
    return;
  }

  let subtotal = valorProduto * quantidade;

  // Atualiza o HTML da lista de produtos
  let listaProdutos = document.getElementById("lista-produtos");
  let itemCarrinho = document.createElement("section");
  itemCarrinho.classList.add("carrinho__produtos__produto");

  itemCarrinho.innerHTML = `
    <span class="texto-azul">${quantidade}x</span> ${nomeProduto} 
    <span class="texto-azul">R$${subtotal}</span>
    <button class="remover-item" style="margin-left: 10px; background: none; border: none; color: red; cursor: pointer;">[x]</button>
  `;

  // Botão de remover item
  let botaoRemover = itemCarrinho.querySelector(".remover-item");
  botaoRemover.addEventListener("click", function () {
    listaProdutos.removeChild(itemCarrinho);
    total -= subtotal;
    document.getElementById("valor-total").innerText = `R$${total}`;
  });

  listaProdutos.appendChild(itemCarrinho);

  // Atualiza o total
  total += subtotal;
  document.getElementById("valor-total").innerText = `R$${total}`;
}

function limpar() {
  document.getElementById("lista-produtos").innerHTML = "";
  total = 0;
  document.getElementById("valor-total").innerText = "R$0";
}