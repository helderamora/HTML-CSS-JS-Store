import 'dotenv/config';

import express from 'express';
import cors from 'cors';

const app = express();
const port = process.env.PORT || 3000; 
const host = process.env.HOST || 'localhost';

app.use(cors());

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Meu Servidor com CORS liberado!')
});

app.listen(port, () => {
    console.log(`Servidor rodando http://${host}:${port}`);
});