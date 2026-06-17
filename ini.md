# [Cluster](https://nodejs.org/docs/latest/api/cluster.html)

- Scale across multiple processes (each on its own core)
- cluster spreads upcoming HTTP requests across cores.

# [Worker threads](https://nodejs.org/docs/latest/api/worker_threads.html)

- Handle CPU-heavy tasks without blocking event loop.
- worker threads inside each process take care of entensive computations.