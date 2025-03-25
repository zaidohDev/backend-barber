class NotFoundError extends Error {
    public readonly statusCode: number

    constructor(message: string) {
        super(message);
        this.statusCode = 404
        this.name = 'NotFoundError';

        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, NotFoundError)
        }
    }

}

export default NotFoundError;
