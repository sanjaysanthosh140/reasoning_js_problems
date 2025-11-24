// write a program to cont all negative numbers in an array 

let array_8 = [1, 2, 3, 4, -5, 6, 1, 0, -4, -9, 10, 11, -3];

let count = 0;

array_8.forEach((elem, i) => {
    if (elem < 0) {
        count++;
    }
})
console.log("total number of negative numbers ",count);