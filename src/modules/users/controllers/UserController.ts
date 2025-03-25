import { NextFunction, Request, Response } from 'express';
import UserService from './../services/UserService'
import { createUserSchema, updateUserSchema, findUserSchema, deleteUserSchema, listUsersSchema } from './../validators/userSchemas';
import { StatusCodes } from 'http-status-codes';
import { inject, injectable } from 'tsyringe';

@injectable()
class UserController {

    constructor(
        @inject('UserService')
        private userService: UserService) { }

    public async create(request: Request, response: Response, next: NextFunction): Promise<void> {

        try {
            const validateData = createUserSchema.parse(request.body)
            const user = await this.userService.createUser(validateData.name, validateData.email, validateData.password);
            response.status(StatusCodes.CREATED).json(user);
        } catch (error) {
            next(error)
        }
    }

    public async findUser(request: Request, response: Response, next: NextFunction): Promise<void> {

        try {
            const validateData = findUserSchema.parse(request.params)
            const user = await this.userService.findUser(validateData.id);
            response.status(StatusCodes.OK).json(user)
        } catch (error) {
            next(error)
        }
    }

    public async updateUser(request: Request, response: Response, next: NextFunction): Promise<void> {
        const { id } = request.params
        try {
            const validateData = updateUserSchema.parse({ id, ...request.body });
            const user = await this.userService.updateUser(
                id,
                validateData.name || '',
                validateData.email || '',
                validateData.password || '',
                new Date()
            );
            response.status(StatusCodes.OK).json(user);
        } catch (error) {
            next(error);
        }
    }

    public async deleteUser(request: Request, response: Response, next: NextFunction): Promise<Response | undefined> {
        try {
            const validateData = deleteUserSchema.parse(request.params)
            await this.userService.deleteUser(validateData.id);
            return response.status(StatusCodes.NO_CONTENT).send();
        } catch (error) {
            next(error);
        }
    }

    public async listUsers(request: Request, response: Response, next: NextFunction): Promise<Response | undefined> {
        try {
            const filters = listUsersSchema.parse(request.query) || {}
            const users = await this.userService.findUsers(filters);
            return response.status(StatusCodes.OK).json(users);
        } catch (error) {
            next(error);
        }
    }

}

export default UserController;