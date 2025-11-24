// wrote a program of find most repeated element --
let arr_01 = [10, 12, 13, 1, 2, 14, 10, 12, 13, 15, 19];
let arr_02 = [];
let twice_arr = [];
for (let i = 0; i < arr_01.length; i++) {
    arr_02.push(0);
}

for (let j = 0; j < arr_01.length; j++) {
    for (let x = j + 1; x < arr_01.length - 1; x++) {
        if (arr_01[j] === arr_01[x]) {
            arr_01.splice(x, 1);
            twice_arr.push(arr_01[j]);
        }
    }
}

console.log("after remove tuplicates", arr_01);

console.log("repated ", twice_arr);