const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    const resumoDiv = document.querySelector('.resumo');
    const opcoes = document.querySelectorAll('.opcao');
    let pagamentoSelecionado = null;

    function renderResumo() {
      resumoDiv.innerHTML = "";
      if (carrinho.length === 0) {
        resumoDiv.innerHTML = "<p>Seu carrinho está vazio.</p>";
        return;
      }

      let total = 0;
      carrinho.forEach(item => {
        const linha = document.createElement('div');
        linha.classList.add('linha');

        const nome = document.createElement('span');
        nome.textContent = item.nome;

        const preco = document.createElement('span');
        preco.textContent = `R$ ${item.preco.toFixed(2).replace('.', ',')}`;

        linha.appendChild(nome);
        linha.appendChild(preco);
        resumoDiv.appendChild(linha);

        total += item.preco;
      });

      const linhaTotal = document.createElement('div');
      linhaTotal.classList.add('linha', 'total');

      const labelTotal = document.createElement('span');
      labelTotal.textContent = 'Total';

      const precoTotalSpan = document.createElement('span');
      precoTotalSpan.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;

      linhaTotal.appendChild(labelTotal);
      linhaTotal.appendChild(precoTotalSpan);
      resumoDiv.appendChild(linhaTotal);
    }

    // Seleção de método de pagamento
    opcoes.forEach(opcao => {
      opcao.addEventListener('click', () => {
        opcoes.forEach(o => o.classList.remove('selecionada'));
        opcao.classList.add('selecionada');
        pagamentoSelecionado = opcao.getAttribute('data-pagamento');
      });
    });

    // Botão finalizar
    document.getElementById('finalizar').addEventListener('click', () => {
      if (carrinho.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
      }

      // Limpa o carrinho
      localStorage.removeItem('carrinho');

      alert('Compra finalizada com sucesso!');

      window.location.href = '../index.html';
    });

    window.onload = renderResumo;