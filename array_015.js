let arr_015 = [1, 12, 3, 4, 5, 2, 1, 4, 12, 3, 13, 19];

for (let i = 0; i <= arr_015.length - 1; i++) {
    for (let j = i + 1; j < arr_015.length; j++) {
        if (arr_015[i] == arr_015[j]) {
            arr_015[i] = 0;
            arr_015[j] = 0;
        }
    }
}


let count = 0
let newarr =[];
newarr = arr_015.filter((elem, i) => {
    if (elem !== 0) {
        count++
        return arr_015[i];
    }
})
console.log(count);
console.log(newarr);