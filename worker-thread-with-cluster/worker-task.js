const { parentPort } = require("worker_threads");

parentPort.on("message", (num) => {
    let sum = 0;
    for (let i = 0; i < 1e8; i++) sum += num; // heavy loop
    parentPort.postMessage(sum);
});