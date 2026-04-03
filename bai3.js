function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}

const n1 = 7;
const n2 = 10;
console.log(`${n1} có phải số nguyên tố không?`, isPrime(n1));
console.log(`${n2} có phải số nguyên tố không?`, isPrime(n2));
