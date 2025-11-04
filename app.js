let listaDeNumerosSorteados = [];
let numeroLimite = 10;
// Selecionando os elementos de áudio
let somVenceu = document.getElementById("Venceu");
let somNovoJogo = document.getElementById("novo jogo");

// Gerando o número secreto
let numeroSecreto = gerarNumeroAleatorio();

let tentativas = 1;





// Funções auxiliares
function esconderTrofeu(){
    let trofeuVitoria = document.getElementById('trofeu__vitoria');
    trofeuVitoria.style.visibility = 'hidden';
    trofeuVitoria.style.display = 'none';
}

function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, "Brazilian Portuguese Female",
    {rate:1.2});
}


// Exibir mensagem inicial
function exibirMensagemInicial(){
 exibirTextoNaTela('.container__texto h1', 'Jogo do número secreto');
 exibirTextoNaTela('.container__texto p', 'Escolha um número de 1 a 10');
}


// Exibir troféu de vitória
function trofeu(){  
    let trofeuVitoria = document.getElementById('trofeu__vitoria');
    trofeuVitoria.style.visibility = 'visible';
    trofeuVitoria.style.display = 'block';
    setTimeout(() => {
        trofeuVitoria.style.visibility = 'hidden';
    }, 1000);
}




esconderTrofeu();
exibirMensagemInicial();

let tentativasElemento = document.querySelector('.container__tentativas h1');
tentativasElemento.innerHTML = tentativas;



function verificarChute() {
    let chute = document.querySelector('input').value; 
    if (chute == numeroSecreto) {
        exibirTextoNaTela('.container__texto h1', 'Você acertou! ');
        let palavraTentativas = tentativas > 1 ? ' tentativas' : ' tentativa';
        let mensagemTentativas = `Você acertou o número Secreto em ${tentativas} ${palavraTentativas}!`;
        exibirTextoNaTela('.container__texto p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
        trofeu();
        somVenceu.play();
        
    } else {
        if (chute > numeroSecreto) {
        exibirTextoNaTela('.container__texto P', 'o número secreto é menor que ' + chute);
        } else {
        exibirTextoNaTela('.container__texto P', 'o número secreto é maior que ' + chute);
        }
        tentativas++;  
        limparCampo();
    }
    let tentativasElemento = document.querySelector('.container__tentativas h1');
    tentativasElemento.innerHTML = tentativas;

}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;
    if (quantidadeDeElementosNaLista >= numeroLimite) {
        listaDeNumerosSorteados = [];
    }
    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        return numeroEscolhido;
    }
    
}


function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}


function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    let tentativasElemento = document.querySelector('.container__tentativas h1');
    tentativasElemento.innerHTML = tentativas;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
    somNovoJogo.play();

 

}

// if (chute > 10 || chute < 0){
//    texto = 'apenas numeros de 1 a 10'
//}