// src/config/upload.ts
import path from 'path';
import crypto from 'crypto';
import multer, { StorageEngine } from 'multer';

const tmpFolder = path.resolve(__dirname, '..', '..', 'tmp'); // Pasta temporária

interface IUploadConfig {
    driver: 'disk' | 's3'; // Driver de armazenamento (local ou S3)
    tmpFolder: string; // Pasta temporária para uploads
    uploadsFolder: string; // Pasta final para uploads
    multer: {
        storage: StorageEngine; // Configuração do multer
    };
    config: {
        disk: {}; // Configurações específicas para armazenamento local
        aws: {
            bucket: string; // Nome do bucket S3
        };
    };
}

export default {
    driver: process.env.STORAGE_DRIVER || 'disk', // Define o driver (padrão: disk)
    tmpFolder,
    uploadsFolder: path.resolve(tmpFolder, 'uploads'), // Pasta final

    multer: {
        storage: multer.diskStorage({
            destination: tmpFolder, // Arquivos temporários vão para a pasta tmp
            filename(request, file, callback) {
                const fileHash = crypto.randomBytes(10).toString('hex'); // Gera um hash único
                const fileName = `${fileHash}-${file.originalname}`; // Nome do arquivo
                callback(null, fileName); // Retorna o nome do arquivo
            },
        }),
    },

    config: {
        disk: {}, // Configurações para armazenamento local
        aws: {
            bucket: process.env.AWS_BUCKET || 'gobarber-uploads', // Nome do bucket S3
        },
    },
} as IUploadConfig;