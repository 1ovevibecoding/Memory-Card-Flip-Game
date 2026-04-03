function sortAscending(arr) {
    return arr.slice().sort((a, b) => a - b);
}

const numbers = [40, 100, 1, 5, 25, 10];
console.log(`Mảng ban đầu: [${numbers}]`);
console.log(`Mảng sau khi sắp xếp tăng dần: [${sortAscending(numbers)}]`);
