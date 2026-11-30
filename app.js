import 'dotenv/config';

import express from 'express';
import cors from 'cors';

import userRoutes from './src/routes/usersRoutes.js'

const app = express();
const port = process.env.PORT || 3000; 
const host = process.env.HOST || 'localhost';

app.use(cors());
app.use(express.json());

app.use('/users', userRoutes);

app.listen(port, () => {
    console.log(`🚀 Servidor rodando http://localhost:${port}`);
});