import { find } from "./array_020.js";

let array_021 = [6, 4, 2, 8, 1, 9, 7, 5, 4, 29, 10, 18];

export const orderassent = (array) => {
    for (let i = 0; i <= array.length - 1; i++) {
        for (let j = i + 1; j <= array.length; j++) {
            if (array[i] > array[j]) {
                let temp = array[i];
                array[i] = array[j];
                array[j] = temp;

            }

        }
    }
    return array;
}




find(array_021, orderassent)