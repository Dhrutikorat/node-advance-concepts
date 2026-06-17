const cluster = require("cluster");
const http = require("http");
const os = require("os");
const WorkerPool = require("./worker-pool");

const numCPUs = os.cpus().length;

if (cluster.isMaster) {
    console.log(`Master ${process.pid} running`);

    // Fork workers (one per CPU)
    for (let i = 0; i < numCPUs; i++) {
        cluster.fork();
    }

    cluster.on("exit", (worker) => {
        console.log(`Worker ${worker.process.pid} died, restarting...`);
        cluster.fork();
    });
} else {
    // Create a worker pool inside each process
    const pool = new WorkerPool("./worker-task.js", 2); // 2 threads per process

    // HTTP server
    http.createServer((req, res) => {
        if (req.url === "/heavy") {
            pool.runTask(10, (result) => {
                res.end(`PID: ${process.pid}, Result: ${result}`);
            });
        } else {
            res.end(`Hello from worker ${process.pid}`);
        }
    }).listen(4000, () =>
        console.log(`Worker ${process.pid} started on 4000`)
    );
}
