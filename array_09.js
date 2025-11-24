//  write a program to  insert a element in a specific position 
var arr_ay06 = [1, 2, 3, 4, 5, 5, 6, 7, 8, 9];
console.log("enter position for insert element ");
const elem_position = (position, elem) => {
    position--;
    arr_ay06[position] = elem;
    console.log("updated array", arr_ay06);
}

elem_position(1, 10);
