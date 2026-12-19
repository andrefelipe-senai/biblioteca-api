import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';

dotenv.config({ path: fileURLToPath(new URL('../../.env', import.meta.url))});

export default function(err, req, res, next) {
    console.log('Aplication error', err.stack || err.message);

    const statusCode = err.statusCode || err.status || 500;

    return res.status(statusCode).json({
        error: true,
        message: err.message || 'Internal server error',
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
};