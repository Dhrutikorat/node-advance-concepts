import express from "express";
import fs from 'fs';
import { pipeline } from 'stream/promises';
import expressStatusMonitor from "express-status-monitor";
import zlib from 'zlib';

const app = express();

app.use(expressStatusMonitor());

async function run() {
    await pipeline(
        fs.createReadStream('sample.txt'),
        zlib.createGzip(),
        fs.createWriteStream('sample.zip'),
    );
    console.log('Pipeline succeeded.');
}


app.get('/', async (req, res) => {
    await run();
    // fs.readFile('./sample.txt', (er, data) => {
    //     res.end(data);
    // });

    const readStream = fs.createReadStream('./sample.txt', { encoding: 'utf-8' });

    readStream.on('data', (chunk) => {
        // readStream.pause(); // stop automatic flow
        res.write(chunk);

        // // resume after 1s
        // setTimeout(() => {
        //     readStream.resume();
        // }, 1000);
    });

    readStream.on('end', () => res.end());
});

app.listen(4000, () => console.log(`server running at 4000`));