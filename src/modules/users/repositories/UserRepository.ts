import { prisma } from './../../../shared/infra/prisma'
import { User as PrismaUser, Prisma } from '@prisma/client';
import User from '../domain/User';
import IUserRepository, { CreateUserDTO, UpdateUserDTO } from '../../users/repositories/IUserRepository';

export default class UserRepository implements IUserRepository {

    private toDomain(user: PrismaUser): User {
        return new User(
            user.id,
            user.name,
            user.email,
            user.password,
            user.avatar ?? undefined,
            user.createdAt,
            user.updatedAt
        )
    }

    public async findUsers(where: Prisma.UserWhereInput, skip: number, take: number): Promise<User[]> {
        const users = await prisma.user.findMany()
        return users.map(this.toDomain)
    }

    public async findById(id: string): Promise<User | null> {
        console.log('id recebido', id)
        const userId = await prisma.user.findUnique({ where: { id } })

        return userId ? this.toDomain(userId) : null
    }

    public async findByEmail(email: string): Promise<User | null> {
        const user = await prisma.user.findUnique({ where: { email } })
        return user ? this.toDomain(user) : null

    }
    public async create(data: CreateUserDTO): Promise<User> {
        const user = await prisma.user.create({ data })
        return this.toDomain(user)
    }
    public async save(user: UpdateUserDTO): Promise<User> {
        const updatedUser = await prisma.user.update({
            where: { id: user.id },
            data: {
                name: user.name,
                email: user.email,
                password: user.password,
                updatedAt: new Date(),
            },
        });
        return this.toDomain(updatedUser);
    }

    public async delete(id: string): Promise<boolean> {
        await prisma.user.delete({
            where: { id }
        })
        return true
    }
}