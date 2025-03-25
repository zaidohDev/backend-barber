import User from '../domain/User';

export interface CreateUserDTO {
    name: string;
    email: string;
    password: string;
}

export interface UpdateUserDTO {
    id: string;
    name?: string;
    email?: string;
    password?: string;
    updateAt: Date;
}

export default interface IUserRepository {
    findUsers(where: {}, skip: number, take: number): Promise<User[]>;
    findByEmail(email: string): Promise<User | null>;
    findById(id: string): Promise<User | null>;
    create(data: CreateUserDTO): Promise<User>;
    save(user: UpdateUserDTO): Promise<User | null>;
    delete(id: string): Promise<boolean>;
}
