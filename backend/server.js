const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();
app.use(express.json());
app.use(cors());


// ======================================
// LER JSON
// ======================================

function lerPresentes(){

    return JSON.parse(
        fs.readFileSync(
        'presentes.json')
    );
}


// ======================================
// SALVAR JSON
// ======================================

function salvarPresentes(dados){

    fs.writeFileSync(
        'presentes.json',
        JSON.stringify(
        dados,null,2)
    );
}


// ======================================
// BUSCAR PRESENTE
// ======================================

app.get('/presente/:id',(req,res)=>{

    const presentes =
    lerPresentes();
    const presente =
    presentes.find(
        p => p.id ==
        req.params.id
    );

    res.json(presente);
});


// ======================================
// WEBHOOK MERCADO PAGO
// ======================================

app.post('/webhook',(req,res)=>{
    console.log(req.body);


    // ==================================
    // EXEMPLO DADOS RECEBIDOS
    // ==================================

    /*
    {
      tipo:"cota",
      presenteId:1,
      valor:50
    }

    OU

    {
      tipo:"total",
      presenteId:1
    }
    */


    const dados =
    req.body;

    let presentes =
    lerPresentes();

    let presente =
    presentes.find(
        p => p.id ==
        dados.presenteId
    );


    // ==================================
    // COTA
    // ==================================

    if(dados.tipo == "cota"){
        presente.arrecadado +=
        dados.valor;
    }


    // ==================================
    // TOTAL
    // ==================================

    if(dados.tipo == "total"){
        presente.arrecadado =
        presente.valorTotal;
        presente.comprado = true;
    }


    // ==================================
    // COMPLETO
    // ==================================

    if(presente.arrecadado >=
        presente.valorTotal){
        presente.arrecadado =
        presente.valorTotal;
        presente.comprado = true;
    }


    salvarPresentes(
    presentes);
    res.sendStatus(200);
});


// ======================================
// SERVIDOR
// ======================================

app.listen(3000,()=>{
    console.log(
    "Servidor Online");
});

