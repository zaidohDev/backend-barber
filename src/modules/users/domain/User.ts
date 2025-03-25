// src/modules/users/domain/User.ts
export default class User {
    constructor(
        public readonly id: string,
        public name: string,
        public email: string,
        public password: string,
        public avatar?: string,
        public readonly createdAt?: Date,
        public readonly updatedAt?: Date,
    ) { }
}