1. open other terminal: node index.js
2. open git bash: npx loadtest -n 1200 -c 400 -k http://localhost:4000/heavy

```out
Target URL:          http://localhost:4000/heavy
Max requests: 1200
Concurrent clients: 800
Running on cores: 2
Agent: keepalive

Completed requests: 1200
Total errors: 849
Total time: 30.686 s
Mean latency: 12488.7 ms
Effective rps: 39

Percentage of requests served within a certain time
50% 8347 ms
90% 30296 ms
95% 30327 ms
99% 30360 ms
100% 30369 ms (longest request)
-1: 849 errors
```

3. stop the `index.js` and run `node primary.js`
4. git bash : npx loadtest -n 1200 -c 400 -k http://localhost:4000/heavy

```out
Target URL:          http://localhost:4000/heavy
Max requests:        1200
Concurrent clients:  800
Running on cores:    2
Agent:               keepalive

Completed requests:  1200
Total errors:        665
Total time:          14.676 s
Mean latency:        3475 ms
Effective rps:       82

Percentage of requests served within a certain time
  50%      763 ms
  90%      10920 ms
  95%      12294 ms
  99%      13557 ms
 100%      14549 ms (longest request)

   -1:   665 errors
```