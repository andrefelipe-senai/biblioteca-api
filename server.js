import express, {json, urlencoded} from 'express';

const app = express();
const PORT = 3000;

app.use(json());
app.use(urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.status(200).json({
        "status": "OK",
        "codigo": 200,
        "mensagem": "Bem vindo!"
    })
});

app.post()

app.listen(PORT, () => {console.log('Servidor rodando na porta ' + PORT)});