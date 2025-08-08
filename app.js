//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
// 1) Array para armazenar os nomes dos amigos
let amigos = [];

// 2) Função para adicionar amigos
function adicionarAmigo() {
    const input = document.getElementById('amigo');
    const nome = input.value.trim();

    // Validação
    if (nome === '') {
        alert('Por favor, insira um nome.');
        return;
    }

    // Adicionar ao array
    amigos.push(nome);

    // Atualizar lista na tela
    atualizarListaAmigos();

    // Limpar campo de entrada
    input.value = '';
    input.focus();
}

// 3) Atualizar a lista de amigos na tela
function atualizarListaAmigos() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = ''; // Limpa a lista para evitar duplicatas

    for (let i = 0; i < amigos.length; i++) {
        const li = document.createElement('li');
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

// 4) Função para sortear um amigo
function sortearAmigo() {
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = ''; // Limpa o resultado anterior

    if (amigos.length === 0) {
        alert('Adicione pelo menos um amigo antes de sortear.');
        return;
    }

    const indiceSorteado = Math.floor(Math.random() * amigos.length);
    const nomeSorteado = amigos[indiceSorteado];

    const li = document.createElement('li');
    li.textContent = `O amigo secreto é: ${nomeSorteado}`;
    resultado.appendChild(li);
}