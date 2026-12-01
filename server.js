import db from './src/database/database.js';
import { loggerMiddleware } from './src/middleware/index.js';
import express, { json, urlencoded } from 'express';

const app = express();
const PORT = 3000;

app.use(json());
app.use(urlencoded({ extended: true }));
app.use(loggerMiddleware);

app.get('/', (req, res) => {
    res.status(200).json({
        "status": "OK",
        "codigo": 200,
        "mensagem": "Bem vindo!"
    });
});

app.get('/livros', (req, res) => {  
    
    db('livros').select('*')

        .then((livros) => {
            res.status(200).json(livros)
        })

        .catch((error) => {
            console.log('Ocorreu um erro na consulta de livros.', error)
            res.status(500).json({
                "status": "Erro",
                "codigo": 500,
                "mensagem": "Ocorreu um erro ao consultar os livros."
            })
        })

});

app.listen(PORT, () => {console.log('Servidor rodando na porta ' + PORT)});