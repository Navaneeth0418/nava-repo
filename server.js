const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies (built-in in Express)
app.use(express.json());

// Root route (GET request)
app.get('/', (req, res) => {
    res.send('Hello, World! Your Express server is running.');
});

// Example of an API route (POST request)
app.post('/api/data', (req, res) => {
    const incomingData = req.body;
    res.json({
        message: 'Data received successfully!',
        data: incomingData
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});
