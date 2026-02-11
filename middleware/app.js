const express = require('express');
const app = express();

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url} ${req.host}`);
    next();
});

app.get('/', (req, res) => {
    res.send('Hello from middleware!');
});

app.get('/para', (req, res) => {
    res.send('Hello 3 from middleware!');
});



app.listen(3000, () => {
    console.log('Middleware server is listening on port 3000');
});