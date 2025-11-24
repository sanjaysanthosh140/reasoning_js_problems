// write a program for replace multiples of 4 with * and multiples of 6 with $

let arr_0 = [23, 12, 15, 6, 9, 16, 18, 19, 20, 60, 80, 90, 30, 2]

arr_0.forEach((elm, i) => {
    elm % 6 === 0 ? arr_0[i] = '*' : elm % 4 === 0 ? arr_0[i] = '$' : console.log(`${arr_0[i]}, not muliples of both`);
})

console.log(arr_0);