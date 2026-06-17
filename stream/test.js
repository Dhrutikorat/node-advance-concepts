const arr = [3, 3, 1, 2, 3];

let obj = {}
arr.forEach(item => {
    obj[item] = 0;
    for (let i = 0; i < arr.length; i++) {
        if (item === arr[i]) {
            obj[item] += 1;
        }
    }
})

const maxCount = Math.max(...Object.values(obj));
console.log(arr.length - maxCount);