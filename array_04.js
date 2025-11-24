let arr_1 = [11, 70, 7, 14, 45, 1, 3, 12, 13, 8, 15, 9, 30, 18]

 arr_1.forEach((num, i) => {
    if (num % 7 === 0 || num % 3 === 0) {
        if (num % 7 === 0) {
            arr_1[i] = '+'
        }
        if(num % 3 === 0){
            arr_1[i] = '#'
        }

    }
})

console.log(arr_1);