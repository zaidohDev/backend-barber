interface IJwtConfig {
    secret: string,
    expiresIn: string,
}

export default {
    jwt: {
        secret: process.env.APP_SECRET || 'default_secret_apenas_para_ambiente_dev',
        expiresIn: '1d'

    } as IJwtConfig,
}