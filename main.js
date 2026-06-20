const express = require('express');
const path = require('path');
const routes = require('./backend/routes');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve Static Files (Frontend)
app.use(express.static(path.join(__dirname, 'Frontend')));

// API Routes
app.use('/api', routes);

// Route for specific pages to handle cleaner URLs (optional) or just serve static
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'Frontend', 'index.html'));
});

// Fallback
app.use((req, res) => {
    res.status(404).send('Page not found');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
