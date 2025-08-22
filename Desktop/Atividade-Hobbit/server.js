// Importar pacotes utilizados
import express from "express";
import personagens from "./src/data/personagens.js";

//Criar a aplicacao/server com express
const app = express();
app.use(express.json());


// Criar a const Porta
const serverPort = 3000; 

//Rota principal para checar se esta tudo Ok
app.get("/", (req, res) => {
  res.send("Servidor está rodando...");
});

// Criar Rota para personagens 
app.get ("personagens", (req, res) => {
    res.send (personagens);
})

//Criar a rota do GetById 
app.get("/personagens/:id", (req, res) => {
    // Capturar o id pela URL/LINK da solicitacao 
    const id = parseInt(req.params.id);

    const personagem = personagens.find(p => p.id === id);

if (personagem) {
    res.status(200).json(personagem);
} else {
    res.status(404).json({
        mensagem: "Personagem nao encontrado!"
    })
}
});

// Criar rota para GetByName
app.get("/personagens/nome/:nome", (req, res) => {
    let nome = req.params.nome;
    nome = nome.toLowerCase();

    const nomesFiltrados= personagens.filter(p => p.nome.toLowerCase().includes(nome));

    if(nomesFiltrados) {
        res.status(200).json(nomesFiltrados);
    } else {
        res.status(404).json({
            mensagem: "Personagem não encontrado!"
        })
    }
});



//Criar a rota do GetByTitulo
app.get("/personagens/titulo/:titulo", (req, res) => {
    let titulo = req.params.titulo;
    titulo = titulo.toLowerCase();

    const titulosFiltrados = personagens.filter(p => p.titulo.toLowerCase().includes(titulo.toLowerCase()));

    if(titulosFiltrados) {
        res.status(200).json(titulosFiltrados);
    } else {
        res.status(404).json({
            mensagem: "Personagem não encontrado!"
        })
    }
});

//Criar a rota do GetByRaca
app.get("/personagens/raca/:raca", (req, res) =>{
    let raca = req.params.raca;
    raca = raca.toLowerCase();

    const racasFiltradas = personagens.filter(p => p.raca.toLowerCase().includes(raca.toLowerCase()));
    if (racasFiltradas) {
        res.status(200).json(racasFiltradas);
    } else {
        res.status(404).json ({
            mensagem: "Personagem não encontrado"
        })
    }
});

//Criar a rota do GetByAfiliacao
app.get("/personagens/afiliacao/:afiliacao", (req, res) =>{
    let afiliacao = req.params.afiliacao;
    afiliacao = afiliacao.toLowerCase();

    const afiliacoesFiltradas = personagens.filter(p => p.afiliacao.toLowerCase().includes(afiliacao.toLowerCase()));
    if (afiliacoesFiltradas) {
        res.status(200).json(afiliacoesFiltradas);
    } else {
        res.status(404).json ({
            mensagem: "Personagem não encontrado"
        })
    }
});

//Criar a rota do GetByArma
app.get("/personagens/arma/:arma", (req, res) =>{
    let arma = req.params.arma;
    arma = arma.toLowerCase();

    const armasFiltradas = personagens.filter(p => p.arma.toLowerCase().includes(arma.toLowerCase()));
    if (armasFiltradas) {
        res.status(200).json(armasFiltradas);
    } else {
        res.status(404).json ({
            mensagem: "Personagem não encontrado"
        })
    }
});


//Criar a rota do GetByDescrição
app.get("/personagens/descricao/:descricao", (req, res) =>{
    let descricao = req.params.descricao;
   descricao = descricao.toLowerCase();

    const descricoesFiltradas = personagens.filter(p => p.descricao.toLowerCase().includes(descricao.toLowerCase()));
    if (descricoesFiltradas) {
        res.status(200).json(descricoesFiltradas);
    } else {
        res.status(404).json ({
            mensagem: "Personagem não encontrado"
        })
    }
});


// Boolean
app.get("/personagens/vivos/sim", (req, res) => {
    const personagensVivos = personagens.filter(p => p.vivo === true);

    if (personagensVivos) {
        res.status(200).json(personagensVivos);
    } else {
        res.status(404).json ({
            mensagem: "Não há personagens vivos" 
        })
    }
})

// Iniciar o servidor
app.listen(serverPort, () => {
  console.log(`O servidor está funcionando...`);
});