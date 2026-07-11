const express = require('express');
const path = require('path');

const app = express();
const port = 8003;

// Serve static files from public folder
app.use(express.static(path.join(__dirname, 'public')));

// GET route
app.get('/gethello', (req, res) => {
    res.send('Hello NodeJS!!');
});

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
