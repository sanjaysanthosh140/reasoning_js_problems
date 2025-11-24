let avg_019 = [10, 20, 22, 3, 5, 90, 8, 10];

function avg() {
    let sum = 0;
    avg_019.map((elm) => {
        sum = sum + elm;
    })
    return sum + avg_019.length
}

console.log(avg());