import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';

const validateRequest = (schema: ZodSchema<any>) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            schema.parse(req.body);
            next();
        } catch (error) {

            if (error instanceof ZodError) {
                return res.status(400).json({
                    message: 'Validation error',
                    errors: error.errors,
                });
            }
            next(error);
        }
    };
};

export default validateRequest;