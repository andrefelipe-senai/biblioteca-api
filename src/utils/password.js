import bcrypt from 'bcrypt';

const  SALT_ROUNDS = 10;

class Password {
    static async hash(password) {
        const plainPassword = String(password);

        return await bcrypt.hash(plainPassword, SALT_ROUNDS);
    };

    static async verify(password, hashedPassword) {
        const plainPassword = String(password);

        return await bcrypt.compare(plainPassword, hashedPassword);
    };
}

export default Password;