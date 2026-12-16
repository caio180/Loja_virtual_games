import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import morgan from 'morgan';
import router from './routes/rotas.js';

const app = express();
const porta = process.env.PORT;

app.use(morgan('dev'));
app.use(express.json());
app.use(cors({
    origin: process.env.URL_ORIGIN
}));

app.get('/', (req, res) =>{
    res.send('API Funcionando');
}) 

app.use('/catalog', router);

app.listen(porta, () => console.log(`Servidor rodando: http://localhost:${porta}`));