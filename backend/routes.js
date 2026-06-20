const express = require('express');
const router = express.Router();
const auth = require('./auth');
const db = require('./database');

// Auth Routes
router.post('/signup', (req, res) => {
    const { name, email, password } = req.body;
    const result = auth.signup(name, email, password);
    res.json(result);
});

router.post('/login', (req, res) => {
    const { email, password } = req.body;
    const result = auth.login(email, password);
    res.json(result);
});

// User/Seller Routes
router.get('/products', (req, res) => {
    const products = db.getProducts();
    res.json(products);
});

router.post('/add-product', (req, res) => {
    const { title, price, image, description, sellerId } = req.body;
    // In a real app we would verify sellerId
    const newProduct = {
        id: Date.now(),
        title,
        price,
        image,
        description,
        sellerId
    };
    db.addProduct(newProduct);
    res.json({ success: true, product: newProduct });
});

module.exports = router;
