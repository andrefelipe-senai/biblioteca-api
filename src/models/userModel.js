import db from '../database/database.js';

class UserModel {
    constructor({ id, name, email, password } = {}) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
    }

    async create() {
        const [id] = await db('users').insert({
            name: this.name,
            email: this.email,
            password: this.password
        });

        this.id = id;
    }

    static async findById(id) {
        const userData = await db('users')
            .select('id', 'name', 'email')
            .where({ id }).first();
        
        if (!userData) return null;
        
        return userData;
    }

    static async findByEmail() {
        
    }
}   

export default UserModel;