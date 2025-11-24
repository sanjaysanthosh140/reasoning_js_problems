let arr_03 = [1, 2, 3, -1, -5, 3, 5, 3, 9, 1, 0, 11, 1];
let arr_close_zero = [];
arr_03.forEach((elm, i) => {
    if (elm < 0 || arr_03[i] - 1 === 0) {
        //console.log("this elm is close to zero", arr_03[i]);
        arr_close_zero.push(arr_03[i]);
    }
})

console.log('spot elm close to zero', arr_close_zero);