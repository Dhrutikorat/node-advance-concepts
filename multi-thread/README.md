
1. open git bash
2. curl -o /dev/null -s -w "Time: %{time_total}\n" http://localhost:4000/blocking

- Define four thread
Time: 9.140000

- Without define thread
Time: 26.562000