import express from 'express';

const app = express();
const port = 4000;

app.get('/heavy', (req,res) => {
    let total = 0;
    for (let i = 0; i < 50000000; i++) {
        total++;
    }
    res.status(200).send(`The result of CPU intensive task is ${total}`);
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    console.log(`process id ${process.pid}`)
});
