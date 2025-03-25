import { container } from 'tsyringe';
import IUserRepository from './../modules/users/repositories/IUserRepository';
import UserRepository from './../modules/users/repositories/UserRepository';
import UserService from './../modules/users/services/UserService';

// Registra o repositório
container.registerSingleton<IUserRepository>(
    'UserRepository',
    UserRepository,
);

// Registra o serviço
container.registerSingleton('UserService', UserService);

export { container };
