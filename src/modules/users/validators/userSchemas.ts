import zod, { z } from 'zod'

export const createUserSchema = z.object({
    name: z.string().min(3, { message: 'Nome deve ter pelo menos 3 caracteres' }),
    email: z.string().email({ message: 'E-mail inválido' }).trim(),
    password: z.string().min(6, { message: 'Senha deve ter pelo menos 6 caracteres' }).trim(),
})

export const updateUserSchema = z.object({
    name: z.string().min(3, { message: 'Nome deve ter pelo menos 3 caracteres' }).optional(),
    email: z.string().email({ message: 'E-mail inválido' }).trim().optional(),
    password: z.string().min(6, { message: 'Senha deve ter pelo menos 6 caracteres' }).trim().optional(),
})

export const listUsersSchema = z.object({
    name: z.string().optional(),
    email: z.string().email({ message: 'E-mail inválido' }).optional(),
});

export const deleteUserSchema = z.object({ id: z.string().uuid({ message: 'ID inválido' }) })

export const findUserSchema = z.object({ id: z.string().uuid('ID inválido') })

export const findUsersSchema = z.object({ id: z.string().uuid('ID inválido') })