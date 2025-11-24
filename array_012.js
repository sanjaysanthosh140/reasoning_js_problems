//  write a program for replacae all even number with 0 and odd numbers wiht 1 in a array

let array_010 = [1, 0, 3, 0, 5, -9, 7, 8, 9, -1, 11, 12, -8, 14, 15, 16, -9, 18, 19, -13];

array_010.forEach((elem, i) => {
    if (elem % 2 === 0) {
        array_010[i] = 0
    } else if (elem % 2 === 1) {
        array_010[i] = 1;
    }
})

console.log(array_010);
