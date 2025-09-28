let listaDeNumerosEscolhidos = [];
let numeroLimite = 100;
let numeroSecreto = gerarUmNumeroAleatorio()
let tentativas= 1;
function exibirTextoNaTela(tag,texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}
function exibirMensagemInicial(){
    exibirTextoNaTela('h1','Jogo do Número');
    exibirTextoNaTela('p',`Escolha um número entre 1 e ${numeroLimite}`);
    resposiveVoice.speak(texto,'Brazilian Portuguese Female',{rate:1.2});
}
exibirMensagemInicial();

function gerarUmNumeroAleatorio(){
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadesDeElementosDaLista = listaDeNumerosEscolhidos.length;
    if(quantidadesDeElementosDaLista == numeroLimite){
        listaDeNumerosEscolhidos = [];
    }
    if(listaDeNumerosEscolhidos.includes(numeroEscolhido)){
        return gerarUmNumeroAleatorio();
    }else{
        //push adiciona item ao o array no javascript
        listaDeNumerosEscolhidos.push(numeroEscolhido);
        console.log(listaDeNumerosEscolhidos);
        return numeroEscolhido;
    }
}

function verificarChute(){
    let chute = document.querySelector('input').value;
    if (chute == numeroSecreto){
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa'
        let mensagemTentativas = `Parabéns! Você acertou o número com ${tentativas} ${palavraTentativa}.`;
        exibirTextoNaTela('p',mensagemTentativas)
        document.getElementById('reiniciar').removeAttribute('disabled');

    }else{
        if(chute > numeroSecreto){
            exibirTextoNaTela('p', `Errado! O número é menor`);
        }else{
            exibirTextoNaTela('p',`Errado! O número é maior`);
        }
        tentativas++;
        limparCampo();
    }
}
function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}
function reiniciarJogo(){
    numeroSecreto = gerarUmNumeroAleatorio();
    tentativas = 1;
    limparCampo();
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled',true);
}

