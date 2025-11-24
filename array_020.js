let array_0_20 = [10,20,40,50,90,8,40,10];

const avg_fun = (n,array) =>{
   let sum =0;
    array.map((elem)=>{
        sum = sum+elem
   })

   return sum/n;
}

export function find(array,cb){
    console.log(cb(array))
}


//find(array_0_20,avg_fun);
