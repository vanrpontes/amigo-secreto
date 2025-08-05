// O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. 
// Aqui você deverá desenvolver a lógica para resolver o problema.

// O objetivo principal deste desafio é desenvolver habilidades em lógica de programação, 
// concentrar exclusivamente em construir a lógica do código JavaScript, 
// aplicando conceitos-chave como funções, arrays, condicionais e variáveis. 

// Funcionalidades:
// Adicionar nomes: Os usuários escreverão o nome de um amigo em um campo de texto e o adicionarão a uma lista 
// visível ao clicar em "Adicionar".

// Validar entrada: Se o campo de texto estiver vazio, o programa exibirá um alerta solicitando um nome válido.

// Visualizar a lista: Os nomes inseridos aparecerão em uma lista abaixo do campo de entrada.

// Sorteio aleatório: Ao clicar no botão "Sortear Amigo", um nome da lista será selecionado aleatoriamente e 
// exibido na página.


let listaAmigos = [];   // Declarado um array vazia chamada listaAmigos como variável global


function adicionarAmigo() {   // essa função é executada toda vez que o botão 'Adicionar' é clicado
    let nomeAmigo = document.querySelector('input').value;

    if (nomeAmigo != '') {
        listaAmigos.push(nomeAmigo);   // Adiciona o nome na lista
        let lista = document.getElementById('listaAmigos'); // Encontra o elemento na página
        lista.innerHTML = listaAmigos.join(', '); // Converte o array para uma string e exibe

        // Limpar o campo de texto depois de adicionar o nome
        document.querySelector('input').value = '';

    } else {
        alert('Por favor, insira um nome válido.')
    }
};


function sortearAmigo() {
    if (listaAmigos.length <= 0) {
        alert('Adicione pelo menos um amigo para sortear');
        return;
    }

    let numeroSorteado = parseInt(Math.random() * listaAmigos.length);
    let amigoSorteado = listaAmigos[numeroSorteado];

    // Encontrar o elemento do resultado
    let resultado = document.getElementById('resultado');

    // Definir cor verde
    resultado.innerHTML = `Seu amigo secreto é ${amigoSorteado}`;
    resultado.style.color = 'green';

    let botaoAdicionar = document.querySelector('.button-add');
    botaoAdicionar.disabled = true;

}