// src/shared/middlewares/ensureAuthenticated.ts
import { Request, Response, NextFunction } from 'express';
import authConfig from './../../config/auth';
import { verify } from 'jsonwebtoken';

interface ITokenPayload {
    iat: number; // Timestamp de criação do token
    exp: number; // Timestamp de expiração do token
    sub: string; // ID do usuário (subject)
}

declare module 'express-serve-static-core' {
    interface Request {
        user: {
            id: string;
        };
    }
}

interface ITokenPayload {
    iat: number; // Timestamp de criação do token
    exp: number; // Timestamp de expiração do token
    sub: string; // ID do usuário (subject)
}

export default function ensureAuthenticated(
    request: Request,
    response: Response,
    next: NextFunction,
): void {
    const authHeader = request.headers.authorization;

    if (!authHeader) {
        throw new Error('Token não fornecido');
    }

    const [, token] = authHeader.split(' '); // Extrai o token do cabeçalho

    try {
        const decoded = verify(token, authConfig.jwt.secret) as ITokenPayload; // Valida o token
        request.user = { id: decoded.sub }; // Adiciona o ID do usuário à requisição
        return next(); // Permite o acesso à rota
    } catch {
        throw new Error('Token inválido');
    }
}