import db from '../database/database.js';

class UserModel {
    constructor({ id, name, email, password } = {}) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
    }

    async create() {
        const result = await db('users').insert({
            name: this.name,
            email: this.email,
            password: this.password
        });

        this.id = result[0];
        return this;
    }
}   

export default UserModel;