function reverseString(str) {
    return str.split('').reverse().join('');
}

const text = "hello javascript";
console.log(`Chuỗi gốc: "${text}"`);
console.log(`Chuỗi đảo ngược: "${reverseString(text)}"`);
