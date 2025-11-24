let arr_1 = [2, 1, 9, 3, 10, 11, 13, 14, 77, 1, 7, 44, 20, 19];
let arr_2 = [];
let sum = 0;
for (i = 0; i < arr_1.length; i++) {
    if (arr_1[i] % 10 === 0) {
         arr_2.push(arr_1[i]);
         sum = sum + arr_1[i];
        
    }
}

console.log(sum);
console.log(arr_2)