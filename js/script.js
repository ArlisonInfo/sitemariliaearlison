// ====================================
// CONFIGURAÇÃO
// ====================================

const API_URL =
"http://localhost:3000";


// ====================================
// ATUALIZAR PRESENTE
// ====================================

async function atualizarPresente(id){

    const resposta = await fetch(
        `${API_URL}/presente/${id}`
    );

    const presente =
    await resposta.json();


    // PORCENTAGEM

    let porcentagem =

        (presente.arrecadado /
         presente.valorTotal) * 100;


    // LIMITAR

    if(porcentagem > 100){

        porcentagem = 100;
    }


    // BARRA

    document
    .getElementById(`barra-${id}`)
    .style.width =
    porcentagem + "%";


    // TEXTO

    document
    .getElementById(`texto-${id}`)
    .innerHTML =
    `Arrecadado R$
    ${presente.arrecadado.toFixed(2)}
    de R$
    ${presente.valorTotal.toFixed(2)}`;


    // STATUS
    if(presente.comprado){
        document
        .getElementById(`status-${id}`)
        .innerHTML =
        "Presente comprado";
        // BOTÃO TOTAL
        let botao =
        document.getElementById(
        `btn-presente-${id}`);
        botao.innerHTML =
        "Indisponível";
        botao.classList.add(
        "btn-desativado");
        botao.removeAttribute("href");
    }
}

// ====================================
// ATUALIZAR AUTOMÁTICO
// ====================================
setInterval(()=>{

    atualizarPresente(1);

},3000);


// INICIAR

atualizarPresente(1);

let presentes = {};
// PEGAR CARD

const card = document.getElementById(
"presente-1"
);
// PEGAR VALOR DO HTML
const valorTotal = parseFloat(
card.dataset.valor
);

// CRIAR PRESENTE
presentes[1] = {

    valorTotal:valorTotal,
    arrecadado:0,
    comprado:false
};



