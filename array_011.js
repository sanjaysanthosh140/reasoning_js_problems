// write a program for take total count of  negative numbers and sum positive numbers 

let array_09 = [1, 2, 3, -4, -5, 6, 7, -8, -9, 10, -11, -12, 13];
let negative = 0;
let total = 0;
array_09.forEach((elm) => {
    elm < 0 ? negative++ : total = total + elm;
})

console.log("count of negative numbers", negative);
console.log("sum of positive numbers", total);