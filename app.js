let lisDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroSecreto();
let tentativas = 1;

function exibirMensagem(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, "Brazilian Portuguese Female", {rate: 1.2});
}

function exibirMensagemInicial() {
exibirMensagem('h1', 'Jogo do número secreto');
exibirMensagem('p', 'Descubra o número secreto entre 1 e 10');
}

exibirMensagemInicial();

function verificarChute() {
    let chute = document.querySelector('input').value;

    if (chute == numeroSecreto) {
        exibirMensagem('h1', 'Parabéns! Você acertou o número secreto!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTetativas = `Você acertou o número secreto em ${tentativas} ${palavraTentativa}.`;
        exibirMensagem('p', mensagemTetativas);
        document.getElementById('reiniciar').removeAttribute('disabled');    
    } else {
        if (chute > numeroSecreto) {
            exibirMensagem('p', 'O número secreto é menor');
        } else {
            exibirMensagem('p', 'O número secreto é maior');
        }
        tentativas++;
        limparCampo();
}
    }

function gerarNumeroSecreto() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = lisDeNumerosSorteados.length;

if (quantidadeDeElementosNaLista == numeroLimite) {
    lisDeNumerosSorteados = [];
}
    if (lisDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroSecreto();
    } else {
        lisDeNumerosSorteados.push(numeroEscolhido);
        return numeroEscolhido;
    }
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroSecreto();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', 'true');

}