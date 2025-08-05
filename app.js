let nomes = [];

function exibirTextoNaTela() {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}


function adicionarAmigo() {
    let input = document.querySelector('input');
    let amigos = input.value;

    if (amigos == "") {
        alert('Por favor, adicione um nome válido');
    }else {
        nomes.push(amigos);
    }
    listaAmigos();
    limparcampo();
}

function listaAmigos() {
    let ul = document.getElementById('listaAmigos');
    ul.innerHTML = '';

     for(let nome of nomes) {
    let li = document.createElement('li');
    li.textContent =  nome;
    ul.appendChild(li);
     }
}

function sortearAmigo() {
    let ul = document.getElementById('resultado');
    ul.innerHTML = 'Seu amigo sorteado é: ';

    if (nomes.length == 0) {
        alert('Insira nomes para sortear');
        return;
    }

    let indiceAleatorio = Math.floor(Math.random() * nomes.length);
    let nomeAleatorio = nomes[indiceAleatorio];

    let li = document.createElement('li');
    li.textContent = nomeAleatorio;
    ul.appendChild(li);

    document.getElementById('adicionarAmigo').innerHTML = '';
}

function limparcampo(){
    let input = document.querySelector('input');
    input.value = '';
}