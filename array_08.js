// write a program delete duplicate elements in an array and reverse the array 

var arr_05 = [1, 2, 3, 4, 5, 2, 3, 4, 8, 9, 11, 10, 13];

arr_05.forEach((elm, i) => {
    for (let x = i + 1; x <= arr_05.length - 1; x++) {
        if (elm === arr_05[x]) {
            arr_05.splice(1, x);
        }
    }
})

let arry_modify = arr_05.reverse();
console.log(arry_modify);
