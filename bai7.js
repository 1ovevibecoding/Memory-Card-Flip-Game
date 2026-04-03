function fibonacci(n) {
    if (n <= 0) return 0;
    if (n === 1) return 1;
    
    let a = 0;
    let b = 1;
    let c = 0;
    
    for (let i = 2; i <= n; i++) {
        c = a + b;
        a = b;
        b = c;
    }
    
    return b;
}

const n = 10;
console.log(`Số Fibonacci thứ ${n} là:`, fibonacci(n));
