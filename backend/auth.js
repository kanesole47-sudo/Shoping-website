const db = require('./database');

module.exports = {
    signup: (name, email, password) => {
        if (db.findUser(email)) {
            return { success: false, message: 'User already exists' };
        }
        const newUser = { id: Date.now(), name, email, password, role: 'user' }; // role can be 'user' or 'seller'
        db.saveUser(newUser);
        return { success: true, user: newUser };
    },
    login: (email, password) => {
        const user = db.findUser(email);
        if (!user || user.password !== password) {
            return { success: false, message: 'Invalid credentials' };
        }
        return { success: true, user };
    }
};
