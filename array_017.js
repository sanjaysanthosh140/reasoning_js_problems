let array_017 = [11, 2, 3, 14, 5, 6, 79, 90, 11];


function setposition(position, elm) {
    position--;
    array_017[position] = elm
    return array_017;
}

function arrange(positon, elm, cb) {
    console.log(cb(positon, elm))
}


arrange(3, 10, setposition);