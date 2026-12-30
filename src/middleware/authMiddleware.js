import jwt from 'jsonwebtoken';

export default function(req, res, next) {
    try {
        const authHeader = req.headers.authorization;
    
        if (!authHeader || !authHeader.startsWith('Bearer')) {
            const err = new Error('Authorization header is missing or malformed.');
            err.statusCode = 401;
            throw err;
        }

        const token = authHeader.split(' ')[1];

        if (!process.env.JWT_TOKEN) {
            const err = new Error('Internal server configuration error.');
            err.statusCode = 500;
            throw err;
        }

        const decodedToken = jwt.verify(token, process.env.JWT_TOKEN);
        req.user = decodedToken;
        next();
    } catch (error) {
        if (!error.statusCode) {
            error.statusCode = 401;
            error.message = 'Invalid or expired token.';
        }
    
        next(error);
    }
}