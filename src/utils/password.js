import bcrypt from 'bcrypt';

const SALT_ROUNDS = 10;

class Password {
    static async hash(password) {
        const pepperedPassword = String(password) + process.env.PEPPER;

        return await bcrypt.hash(String(pepperedPassword), SALT_ROUNDS);
    };

    static async verify(password, hashedPassword) {
        const pepperedPassword = String(password) + process.env.PEPPER;

        return await bcrypt.compare(String(pepperedPassword), hashedPassword);
    };
}

export default Password;