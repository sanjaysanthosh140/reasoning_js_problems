let array_018 = [1, 2, 4, 2, 4, 1, 9, 10, 4, 2];

function removie(position) {
    console.log(position);
    position--;
    array_018.splice(position, 1);
    return array_018
}

function rem_execute(position, cb) {
    console.log(cb(position));

}

setTimeout(() => {
    var position = Math.floor(Math.random() * 9) 
    rem_execute(position, removie);
    
}, 3000);