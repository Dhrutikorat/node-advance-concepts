const { Worker } = require("worker_threads");
const os = require("os");

class WorkerPool {
    constructor(workerPath, size = os.cpus().length) {
        this.workers = [];
        this.queue = [];
        this.current = 0;

        for (let i = 0; i < size; i++) {
            const worker = new Worker(workerPath);
            worker.on("message", (result) => {
                const callback = worker.callback;
                worker.callback = null;
                if (callback) callback(result);
                this.next(worker);
            });
            this.workers.push(worker);
        }
    }

    runTask(data, callback) {
        const worker = this.workers[this.current];
        this.current = (this.current + 1) % this.workers.length;

        if (worker.callback) {
            // Busy → queue the task
            this.queue.push({ data, callback });
        } else {
            worker.callback = callback;
            worker.postMessage(data);
        }
    }

    next(worker) {
        if (this.queue.length > 0) {
            const { data, callback } = this.queue.shift();
            worker.callback = callback;
            worker.postMessage(data);
        }
    }
}

module.exports = WorkerPool;
