const listarJogos = document.getElementById("lista-jogos");
const btnCarrinho = document.getElementById("carrinho_compra");
const modalCarrinho = document.getElementById("modal-carrinho");
const btnFecharModal = document.getElementById("fechar-modal");
const contadorCarrinhoEl = document.getElementById("contador-carrinho");
const containerItensCarrinho = document.getElementById("itens-carrinho");
const totalCarrinhoEl = document.getElementById("total-carrinho");
const btnPerfil = document.getElementById("perfil_usuario")
const modalPerfil = document.getElementById("modal-perfil");
const btnFecharModal2 = document.getElementById("fechar-modal2");
const modalFinalizarCompra = document.getElementById("modal-finalizar-compra");
const btnFecharModal3 = document.getElementById("fechar-modal3");
const btnFinalizarCompra = document.getElementById("finalizar-compra2");
const btnFinalizarCompra1 = document.getElementById("finalizar-compra");
const nomeNaPagina = document.getElementById("usuario");
const nomeDigitado = document.getElementById("nome_usuario");
const senhaDigitada = document.getElementById("senha_usuario");
const btnFinalizarLogin = document.getElementById("finalizar-login");

let carrinho = [];

function adicionarAoCarrinho(jogo) {
    if (!jogo.estoque || jogo.estoque <= 0) {
        alert("Este jogo está indisponível no momento.");
        return;
    }
    const itemExistente = carrinho.find(function(item) {
        return item.nome === jogo.nome;
    });
    if(itemExistente) {
        if(itemExistente.quantidade >= jogo.estoque) {
            alert("Não é possível adicionar mais unidades deste jogo ao carrinho. Estoque insuficiente.");
        }
        else{ 
            itemExistente.quantidade +=1;
        }
    } else {
        carrinho.push({
            nome: jogo.nome,
            preco: jogo.preco,
            quantidade: 1
        });    
    }
    atualizarCarrinho();
}

function removerDoCarrinho(nomeJogo) {
  const index = carrinho.findIndex(function(item) {
    return item.nome === nomeJogo;
  });

  if (index !== -1) {
    if (carrinho[index].quantidade > 1) {
      carrinho[index].quantidade -= 1;
    } else {
      carrinho.splice(index, 1);
    }
  }
  atualizarCarrinho();
}

function atualizarCarrinho() {
  let totalItens = 0;
  carrinho.forEach(function(item) {
    totalItens += item.quantidade;
  });
  contadorCarrinhoEl.textContent = totalItens;
  containerItensCarrinho.innerHTML = "";

  if (carrinho.length === 0) {
    containerItensCarrinho.innerHTML = "<p>Seu carrinho está vazio.</p>";
    totalCarrinhoEl.textContent = "R$ 0,00";
    return;
  }

  carrinho.forEach(function(item) {
    const itemCarrinho = document.createElement("div");
    itemCarrinho.classList.add("item-carrinho");

    itemCarrinho.innerHTML = `
      <span>${item.nome}</span>
      <span>Quantidade: ${item.quantidade}</span>
      <button class="btn-remover" type="button">Remover</button>
      <span>Preço: R$ ${(item.preco * item.quantidade).toFixed(2).replace(".", ",")}</span>
    `;

    const btnRemover = itemCarrinho.querySelector(".btn-remover");
    btnRemover.addEventListener("click", function() {
      removerDoCarrinho(item.nome);
    });

    containerItensCarrinho.appendChild(itemCarrinho);
  });

  let totalPreco = 0;
  carrinho.forEach(function(item) {
    totalPreco += item.preco * item.quantidade;
  });
  totalCarrinhoEl.textContent = `R$ ${totalPreco.toFixed(2).replace(".", ",")}`;
}

modalCarrinho.addEventListener("click", function(event) {
    if(event.target === modalCarrinho) {
        modalCarrinho.classList.add("escondido");
    }
});

btnCarrinho.addEventListener("click", function() {
    modalCarrinho.classList.remove("escondido");
});

btnFecharModal.addEventListener("click", function() {
    modalCarrinho.classList.add("escondido");
});

modalPerfil.addEventListener("click", function(event) {
    if(event.target === modalPerfil) {
        modalPerfil.classList.add("escondido");
    }
});

btnPerfil.addEventListener("click", function() {
    modalPerfil.classList.remove("escondido");
});

btnFecharModal2.addEventListener("click", function(event) {
    modalPerfil.classList.add("escondido");
});

modalFinalizarCompra.addEventListener("click", function(event) {
    if(event.target === modalFinalizarCompra) {
        modalFinalizarCompra.classList.add("escondido");
    }
});

btnFinalizarCompra1.addEventListener('click', function() {
    modalCarrinho.classList.add('escondido');
    modalFinalizarCompra.classList.remove('escondido');
});

btnFinalizarCompra.addEventListener('click', function() {
    alert('Compra realizada com sucesso!');
    modalFinalizarCompra.classList.add('escondido');
});


btnFecharModal3.addEventListener("click", function(event) {
    modalFinalizarCompra.classList.add("escondido");
});

btnFinalizarLogin.addEventListener("click", function(event) {
    const nome = nomeDigitado.value.trim();
    const senha = senhaDigitada.value.trim();

    if (nome !== "" && senha !== "") {
        if(nomeNaPagina) {
            nomeNaPagina.textContent = nome;
        }

        alert('Login realizado!');
        modalPerfil.classList.add('escondido');
    } else {
        alert('Os campos nome e senha precisam ser preenchidos para avançar!');
    }
});

const api_busca = 'http://localhost:5000/catalog';
    fetch(api_busca, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if(!response.ok){
            throw new Error('Erro ao buscar jogos');
        }  
        return response.json()
    })
    .then(data => {
        jogos = data.jogos
        renderizarJogos(jogos);
    })
    .catch(error => {
        console.error('Erro:', error);
    });

    function renderizarJogos(lista) {
    listarJogos.innerHTML = "";

    if(lista.length === 0) {
        listarJogos.innerHTML = "<p>Nenhum jogo encontrado.</p>";
        return;
    }

    lista.forEach(function(jogos) {
        const produto = document.createElement("article");

        produto.classList.add("card-produto");

        produto.innerHTML = `
            <div class="info-produto">
                <h3>${jogos.nome}</h3>
                <p class="plataforma">Plataforma: ${jogos.plataforma.join(", ")}</p>
                <p>Gênero: ${jogos.genero}</p>
                <p>Formato: ${jogos.formato}</p>
                <p>Estoque: ${jogos.estoque ?? 0}</p>
                <p class="preco">R$ ${jogos.preco.toFixed(2).replace(".", ",")}</p>
                <button ${!jogos.estoque ? "disabled" : ""}>
                    ${jogos.estoque ? "Adicionar ao carrinho" : "Indisponível"}
                </button>
            </div>
        `;

        const botao = produto.querySelector("button");
        botao.addEventListener("click", function() {
            adicionarAoCarrinho(jogos);
        });

        listarJogos.appendChild(produto);
    });
}
const campoBusca = document.getElementById("campo-busca");

campoBusca.addEventListener("input", function() {
    const termo = campoBusca.value.toLowerCase().trim();

    const jogosFiltrados = jogos.filter(function(jogo) {
        return jogo.nome.toLowerCase().includes(termo);
    });

    renderizarJogos(jogosFiltrados);
});

