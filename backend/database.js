const fs = require('fs');
const path = require('path');

const usersObjPath = path.join(__dirname, 'data', 'users.json');
const productsObjPath = path.join(__dirname, 'data', 'products.json');

// Helper to read data
function readData(filePath) {
    if (!fs.existsSync(filePath)) {
        return [];
    }
    const data = fs.readFileSync(filePath, 'utf8');
    return data ? JSON.parse(data) : [];
}

// Helper to write data
function writeData(filePath, data) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

module.exports = {
    getUsers: () => readData(usersObjPath),
    saveUser: (user) => {
        const users = readData(usersObjPath);
        users.push(user);
        writeData(usersObjPath, users);
    },
    findUser: (email) => {
        const users = readData(usersObjPath);
        return users.find(u => u.email === email);
    },
    getProducts: () => readData(productsObjPath),
    addProduct: (product) => {
        const products = readData(productsObjPath);
        products.push(product);
        writeData(productsObjPath, products);
    }
};
