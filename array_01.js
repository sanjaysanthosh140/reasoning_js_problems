let arr1 = [13, 11, 2, 1, 6, 18, 9, 12, 15, 16, 3];

for (i = 0; i < arr1.length; i++) {
    let isprime = true;

    if (arr1[i] <= 1) {
        isprime = false;
    }
    for (j = 2; j <= arr1[i] / 2; j++) {
        if (arr1[i] % j === 0) {
            isprime = false;
            break;
        }
    }

    if (isprime) {
        console.log(arr1[i]);
    }

}