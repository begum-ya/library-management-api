import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

interface Env {
    DB_HOST: string;
    DB_USER: string;
    DB_PASS: string;
    DB_NAME: string;
    PORT: number;
}

const env: Env = {
    DB_HOST: process.env.DB_HOST || 'localhost',
    DB_USER: process.env.DB_USER || 'root',
    DB_PASS: process.env.DB_PASSWORD || '',
    DB_NAME: process.env.DB_NAME || 'library_db',
    PORT: Number(process.env.PORT) || 3000
};

export default env;