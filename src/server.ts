import 'reflect-metadata';
import 'dotenv-safe/config';
import express from 'express';
import userRouter from './modules/users/routes';
import errorHandler from './shared/middlewares/errorHandler';
import connectToDatabase from './shared/infra/prisma';

const app = express();
app.use(express.json());

// Rotas
app.get('/', (req, res) => {
    res.send("Hello Barbers")
})
app.use('/api', userRouter);

// Middlewares de Erro
app.use(errorHandler);

// Inicia o servidor
const PORT = process.env.PORT || 3333;
connectToDatabase().then(() => app.listen(PORT, () => console.log(`🚀 Servidor rodando na porta ${PORT}`)));