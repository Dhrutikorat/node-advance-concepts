const express = require('express');

const app = express();
const port = 8000;

app.get('/test', (req, res) => {
    res.status(200).send('<h1>Hello world</h1>');
});

app.listen(port, () => {
    console.log(`server port running on ${port}`);
});