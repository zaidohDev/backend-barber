// src/shared/middlewares/errorHandler.ts
import { Request, Response, NextFunction } from 'express';

interface ErrorResponse {
    status: number;
    message: string;
    error?: string;
}

export default function errorHandler(
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
): void {
    const status = err instanceof CustomError ? err.status : 500;
    const message = err instanceof CustomError ? err.message : 'Erro interno do servidor';
    const errorDetails = process.env.NODE_ENV === 'development' ? err.stack : undefined;

    console.error(`[Erro ${status}] ${req.method} ${req.url} - ${err.message}`);
    if (errorDetails) console.error(errorDetails);

    res.status(status).json({
        status,
        message,
        ...(errorDetails && { error: errorDetails }),
    } as ErrorResponse);
}

// Classe base para erros personalizados
class CustomError extends Error {
    constructor(public status: number, message: string) {
        super(message);
        this.name = this.constructor.name;
    }
}

// Exemplos de erros personalizados que você pode usar no projeto
export class NotFoundError extends CustomError {
    constructor(message: string) {
        super(404, message);
    }
}

export class BadRequestError extends CustomError {
    constructor(message: string) {
        super(400, message);
    }
}

export class UnauthorizedError extends CustomError {
    constructor(message: string) {
        super(401, message);
    }
}