import db from '../database/database.js';

class UserModel {
    constructor({ 
        id, 
        name, 
        email, 
        password 
    } = {}) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
    }

    static list() {
        return db('users')
            .select('id', 'name', 'email');
    }

    static async findById(id) {
        const userData = await db('users')
            .select('id', 'name', 'email')
            .where({ id }).first();
        
        if (!userData) return null;
        
        return new UserModel(userData);
    }

    static async findByEmail(email) {
        const userData = await db('users')
            .select('*')
            .where({ email }).first();

        if (!userData) return null;

        return new UserModel(userData);
    }

    async create() {
        const [id] = await db('users')
            .insert({
                name: this.name,
                email: this.email,
                password: this.password
            });

        this.id = id;
    }
}   

    

export default UserModel;