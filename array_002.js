let arr_1 = [4, 1, 2, 3, 6, 7, 8, 1, 9, 11, 12, 13, 15, 16, 17];
let sum = 0;
let arr_2 = [];
for (i = 0; i < arr_1.length; i++) {
    let isprime = true


    if (arr_1[i] % 3 == 0) {
        sum = sum + arr_1[i];
        //console.log(arr_1[i]);
    }

    if (arr_1[i] <= 1) {
        isprime = false;
    }
    for (let j = 2; j <= arr_1[i] / 2; j++) {
        if (arr_1[i] % 2 == 0) {
            isprime = false;
            break;
        }
    }

    if (isprime) {
        arr_2.push(arr_1[i]);

    }


}

console.log("sum of multiples of 3 ",sum);
console.log("prime number ",arr_2);