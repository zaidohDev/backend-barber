import { inject, injectable } from "tsyringe";
import IUserRepository, { UpdateUserDTO } from "../repositories/IUserRepository";
import User from "../domain/User";
import NotFoundError from "./../../../shared/errors/NotFoundError";
import EmailAlreadyExistsError from "./../../../shared/errors/EmailAlreadyExistsError";

@injectable()
class UserService {
    constructor(
        @inject('UserRepository')
        private userRepository: IUserRepository,
    ) { }

    public async createUser(name: string, email: string, password: string): Promise<User> {
        const emailExistis = await this.userRepository.findByEmail(email)

        if (emailExistis) {
            throw new EmailAlreadyExistsError('Email já está em uso')
        }

        const user = await this.userRepository.create({
            name, email, password
        })
        return user
    }

    public async findUsers(filters?: { name?: string | undefined; email?: string | undefined; page?: string | undefined; limit?: string | undefined; }): Promise<User[]> {
        const where: any = {};

        if (filters?.name) where.name = { contains: filters?.name, mode: 'insensitive' }
        if (filters?.email) where.email = { equals: filters.email }
        const page = filters?.page ? parseInt(filters.page, 10) : 1;
        const limit = filters?.limit ? parseInt(filters.limit, 10) : 10;
        const skip = (page - 1) * limit;

        const users = await this.userRepository.findUsers(where, skip, limit)

        if (!users) {
            throw new NotFoundError('Nenhum usuário foi encontrado!')
        }
        return users
    }

    public async findUser(id: string): Promise<User | null> {
        const user = await this.userRepository.findById(id)
        if (!user) {
            throw new NotFoundError('Usuário não encontrado!')
        }
        return user
    }
    public async updateUser(id: string, name: string, email: string, password: string, updateAt: Date): Promise<User | null> {
        const user = await this.userRepository.findById(id);

        if (!user) {
            throw new NotFoundError('Usuário não encontrado!');
        }

        if (email && email !== user.email) {
            const emailExists = await this.userRepository.findByEmail(email);
            if (emailExists) {
                throw new EmailAlreadyExistsError('Email já está em uso');
            }
        }

        const updateUserDTO: UpdateUserDTO = {
            id: user.id,
            name,
            email,
            password,
            updateAt: new Date(),
        };

        return await this.userRepository.save(updateUserDTO);
    }

    public async deleteUser(id: string): Promise<boolean> {
        const user = await this.userRepository.findById(id);

        if (!user) {
            throw new NotFoundError('Usuário não encontrado!');
        }

        await this.userRepository.delete(id);
        return true;
    }
}

export default UserService