import { PrismaClient } from '@prisma/client';

export const prisma = new PrismaClient();

export default async function connectToDatabase() {
    try {
        await prisma.$connect(); // Conecta ao banco de dados
        console.log('Banco de dados conectado com sucesso!');
    } catch (error) {
        console.error('Erro ao conectar ao banco de dados:', error);
    }
}

