let array1 = [2, 3, 5, 10, 16, 8, 24, 9, 30];
let sum=0;

 array1.map((num) => {
    if (num % 4!==0 && num / 2 !== 0) {
       sum=sum+num;
        
    }
})
