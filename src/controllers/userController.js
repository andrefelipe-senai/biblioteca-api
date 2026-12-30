import UserModel from '../models/userModel.js';
import Password from '../utils/password.js';
import jwt from 'jsonwebtoken';

class UserController {
    
    static async list(req, res, next) {
        try {
            const users = await UserModel.list(); 
            return res.status(200).json(users);
        } catch (error) {
            next(error);
        }

    }
    
    static async getById(req, res, next) {
        try {
            const { id } = req.params;
            const userId = Number(id);

            if (!Number.isInteger(userId) || userId <= 0) {
                const err = new Error('Id must be an integer greater than 0.');
                err.statusCode = 400;
                throw err;
            }

            const user = await UserModel.findById(userId)
            if (!user) {
                const err = new Error('User not found.');
                err.statusCode = 404;
                throw err;
            }

            return res.status(200).json(user)
        } catch (error) {
            next(error);
        }
    }

    static async create(req, res, next) {
        try {
            const { name, email, password } = req.body || {};
            
            if (
                typeof name !== 'string' || 
                typeof email !== 'string' ||
                typeof password !== 'string' || !password.trim() 
            ) { 
                const err = new Error('All fields must be valid strings.'); 
                err.statusCode = 400; 
                throw err; 
            }
            const normalizedName = name.trim().replace(/\s+/g, ' ');
            const normalizedEmail = email.trim().toLowerCase();
            const normalizedPassword = password.trim()

            if(!normalizedName || !normalizedEmail) {
                const err = new Error('All fields are required.');
                err.statusCode = 400;
                throw err;
            }
            
            if (normalizedName.length < 2 || normalizedName.length > 255) {
                const err = new Error('The name must be between 2 and 255 characters and cannot contain special characters.');
                err.statusCode = 400;
                throw err;
            }
            
            const nameRegex = /^[\p{L}]+(?:[-'][\p{L}]+)*(?: [\p{L}]+(?:[-'][\p{L}]+)*)*$/u;            
            if (!nameRegex.test(normalizedName)) {
                const err = new Error('The name contains invalid characters.');
                err.statusCode = 400;
                throw err;
            }
            
            const emailRegex = /^(?!\.)(?!.*\.\.)[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
            if (normalizedEmail.length > 255 || !emailRegex.test(normalizedEmail)) {
                const err = new Error('Invalid format email.');
                err.statusCode = 400;
                throw err;
            }
            
            if (normalizedPassword.length < 6 || normalizedPassword.length > 72) {
                const err = new Error('The password must be between 6 and 72 characters.');
                err.statusCode = 400;
                throw err;
            }

            const emailExists = await UserModel.findByEmail(normalizedEmail);
            if (emailExists) {
                const err = new Error('This email already exists.');
                err.statusCode = 409;
                throw err;
            }

            const hashedPassword = await Password.hash(normalizedPassword)
            
            const user = new UserModel({ 
                name: normalizedName, 
                email: normalizedEmail, 
                password: hashedPassword 
            });

            
            
            await user.create();
            
            if (!process.env.JWT_TOKEN) {
                const err = new Error('Internal server configuration error.');
                err.statusCode = 500;
                throw err;
            }

            const token = jwt.sign(
                { id: user.id, email: user.email },
                process.env.JWT_TOKEN,
                { expiresIn: '8h' }
            )

            return res.status(201).json({
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email
                }, 
                token
            });

        } catch (error) {
            next(error)
        }
    }

}

export default UserController;