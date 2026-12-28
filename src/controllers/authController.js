import jwt from "jsonwebtoken";
import Password from '../utils/password.js';
import UserModel from '../models/userModel.js';

class AuthController {

    static async login(req, res, next) {
        try {
            const { email, password } = req.body || {};

            if (typeof email !== 'string' || typeof password !== 'string') {
                const err = new Error('All fields must be valid strings');
                err.statusCode = 400;
                throw err;
            }

            const normalizedEmail = email.trim().toLowerCase();
            const normalizedPassword = password.trim();

            if (!normalizedEmail || !normalizedPassword) {
                const err = new Error('All fields are required.');
                err.statusCode = 400;
                throw err;
            }

            const emailRegex = /^(?!\.)(?!.*\.\.)[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
            if (!emailRegex.test(normalizedEmail)) {
                const err = new Error('Invalid format email.');
                err.statusCode = 400;
                throw err;
            }

            const user = await UserModel.findByEmail(normalizedEmail);
            if (!user) {
                const err = new Error('Invalid credentials.');
                err.statusCode = 401;
                throw err;
            }

            const validPassword = await Password.verify(normalizedPassword, user.password);
            if (!validPassword) {
                const err = new Error('Invalid credentials.');
                err.statusCode = 401;
                throw err;
            }

            if (!process.env.JWT_TOKEN) {
                const err = new Error('Internal server configuration error.');
                err.statusCode = 500;
                throw err;
            }

            const token = jwt.sign(
                { id: user.id, email: user.email }, 
                process.env.JWT_TOKEN, 
                { expiresIn: '8h' }
            );

            return res.status(200).json({ token });
        } catch (error) {
            next(error);
        }

    }
 }

 export default AuthController;