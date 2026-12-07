import dotenv from 'dotenv';
import app from './src/config/server.js';
dotenv.config();

const PORT = process.env.NODE_PORT || 3000

app.listen(PORT, () => {console.log('Servidor rodando na porta ' + PORT)});