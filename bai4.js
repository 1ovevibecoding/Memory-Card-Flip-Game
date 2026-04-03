function findMax(arr) {
    if (arr.length === 0) return undefined;
    
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

const numbers = [5, 12, 8, 130, 44];
console.log(`Mảng: [${numbers}]`);
console.log(`Số lớn nhất:`, findMax(numbers));
