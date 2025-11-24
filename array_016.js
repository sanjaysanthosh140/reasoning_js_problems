var arr_016 = [11, 1, 12, 12, 14, 15, 19, 10, 18];

for (let i = 0; i <= arr_016.length - 1; i++) {
    for (let j = i + 1; j <= arr_016.length; j++) {
        if (arr_016[i] === arr_016[j]) {
            arr_016[i] = 0;
            arr_016[j] = 0;
        }
    }
}

console.log(arr_016)
let new2arr = arr_016.map((elm, i) => {
    if (elm !== 0) {
        return arr_016[i]
    }
})