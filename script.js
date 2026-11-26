const palavraSecreta = ['Musica', 'Mesa', 'Futebol', 'Leao', 'Tigre', 'Mamute', 'Aura', 'Cadeira', 'Cachorro', 'Iorgute', 'Garrafa', 'Telefone', 'Espelho', 'Cabo', 'Maracuja'];
const VIDAS_INICIAIS = 6;
let tentativasRestantes = VIDAS_INICIAIS;
const num = Math.floor(Math.random() * palavraSecreta.length);
const sorteada = palavraSecreta[num];

let palavraOculta = [];

for (let i = 0; i < sorteada.length; i++) {
    palavraOculta.push("*");
}


let palavra = document.querySelector("#palavra");
palavra.innerHTML = palavraOculta.join(" ");

let telaTentativas = document.querySelector("#vidas");
let telaDescartados = document.querySelector("#descartados");
let CampoDigito = document.querySelector("#campo-digito");
let btnTestar = document.querySelector("#btn-testar");
let statusMensagem = document.querySelector("#status");
let partesBoneco = document.querySelectorAll(".parte");

telaTentativas.innerHTML = tentativasRestantes;

btnTestar.addEventListener("click", testarCodigo);


CampoDigito.addEventListener("keydown", function (evento) {
    if (evento.key === "Enter") {
        testarCodigo();
    }
});

function testarCodigo() {
    let digito = CampoDigito.value.trim();
    CampoDigito.value = "";
    CampoDigito.focus();

    if (digito == "") {
        return;
    }

    let encontrou = false;

    for (let i = 0; i < sorteada.length; i++) {
        if (sorteada[i].toLowerCase() == digito.toLowerCase()) {
            palavraOculta[i] = sorteada[i];
            encontrou = true;
        }
    }

    if (encontrou) {
        palavra.innerHTML = palavraOculta.join(" ");
    } else {
        tentativasRestantes--;
        telaTentativas.innerHTML = tentativasRestantes;
        telaDescartados.innerHTML += `${digito} `;

       
        let indice = VIDAS_INICIAIS - tentativasRestantes - 1;
        if (partesBoneco[indice]) {
            partesBoneco[indice].classList.add("visivel");
        }
    }

    if (tentativasRestantes == 0) {
        statusMensagem.innerHTML = `<p style="color: #ff8a80;"><strong>VIDAS ESGOTADAS!</strong> Você morreu, tente novamente. A palavra era <strong>${sorteada}</strong>.</p>`;
        btnTestar.disabled = true;
        CampoDigito.disabled = true;
    } else if (!palavraOculta.includes("*")) {
        statusMensagem.innerHTML = `<p style="color: #a5f3a5;"><strong>PALAVRA ENCONTRADA!</strong> Parabéns 🎉.</p>`;
        btnTestar.disabled = true;
        CampoDigito.disabled = true;
    }
}

let btnReiniciar = document.querySelector("#btn-reiniciar");

btnReiniciar.addEventListener("click", function () {
    location.reload();
});