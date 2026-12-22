import UserModel from '../models/userModel.js';
import Password from '../utils/password.js';

class UserController {
    static async create(req, res, next) {
        try {
            const { name, email, password } = req.body;

            if (
                typeof name !== 'string' || !name.trim() || // will be updated to accept only letters
                typeof email !== 'string' || !email.trim() || 
                typeof password !== 'string' || !password.trim() 
            ) { 
                const err = new Error('All fields are required and must be valid strings.'); 
                err.statusCode = 400; 
                throw err; 
            }

            if (password.length < 6 || password.length > 72) {
                const err = new Error('The password must be between 6 and 72 characters.');
                err.statusCode = 400;
                throw err;
            }

            const hashedPassword = await Password.hash(password)
            const user = new UserModel({ name, email, password: hashedPassword });
            
            await user.create();
            
            return res.status(201).json({
                "status": "created",
                "code": 201,
                "message": "The user has been created."
            });

        } catch (err) {
            next(err)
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
        } catch (err) {
            next(err);
        }
    }

}

export default UserController;