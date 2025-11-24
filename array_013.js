//  write a program for replace all prime number with 0 and non prime with 1

let array_013 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16];

array_013.forEach((elm, i) => {
    let isPrime = true;
    for (let x = 2; x <= elm / 2; x++) {

        if (elm % 2 === 0) {
            isPrime = false;
        }


    }

    if (isPrime) {
        array_013[i] = 1;
    } else {
        array_013[i] = 0;
    }
})

console.log(array_013);