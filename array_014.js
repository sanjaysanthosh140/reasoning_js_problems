let arr = [1,2,3,4,5,6,7,8];

let out = arr.reduce(function(acc,curr){
    acc = acc+curr;
    return acc;
},0);

console.log(out);
