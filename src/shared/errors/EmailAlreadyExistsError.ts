export default class EmailAlreadyExistsError extends Error {
    private readonly statusCode: number

    constructor(message: string) {
        super(message)
        this.statusCode = 409
        this.message = 'EmailAlreadyExistsError'

        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, EmailAlreadyExistsError)
        }
    }
}