import { compare } from 'bcryptjs';
import { sign } from 'jsonwebtoken';
import authConfig from './../../../config/auth';
import User from './../domain/User';
import IUserRepository from '../repositories/IUserRepository'
import { inject, injectable } from 'tsyringe';

interface Request {
    email: string;
    password: string;
}

interface Response {
    user: User;
    token: string;
}
@injectable()
class AuthenticateUserService {
    constructor(
        @inject('UserRepository')
        private userRepository: IUserRepository) { }

    public async execute({ email, password }: Request): Promise<Response> {

        const user = await this.userRepository.findByEmail(email)

        if (!user) {
            throw new Error('Credenciais inválidas')
        }

        const passwordMatched = await compare(password, user.password);

        if (!passwordMatched) {
            throw new Error('Credenciais inválidas')
        }

        if (!authConfig.jwt.expiresIn) {
            throw new Error('JWT expiration time is not defined');
        }


        const token = sign({}, authConfig.jwt.secret, {
            subject: user.id,
            expiresIn: '1d',
        })

        return {
            user,
            token,
        };
    }
}

export default AuthenticateUserService;
