import { Router } from 'express'
import UserController from './controllers/UserController'
import { container } from './../../shared/container';
const userRouter = Router();

const userController = container.resolve(UserController);

// Passa o método diretamente
userRouter.post('/user/create', (req, res, next) => { userController.create(req, res, next) })
userRouter.get('/users', (req, res, next) => { userController.listUsers(req, res, next) })
userRouter.get('/user/:id', (req, res, next) => { userController.findUser(req, res, next) })
userRouter.put('/user/:id', (req, res, next) => { userController.updateUser(req, res, next) })
userRouter.delete('/user/:id', (req, res, next) => { userController.deleteUser(req, res, next) })

export default userRouter;