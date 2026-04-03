function isPalindrome(str) {
    const formattedStr = str.replace(/\s+/g, '').toLowerCase();
    const reversedStr = formattedStr.split('').reverse().join('');
    
    return formattedStr === reversedStr;
}

const s1 = "madam";
const s2 = "hello";
const s3 = "radar"
console.log(`Chuỗi "${s1}" có phải là Palindrome không?`, isPalindrome(s1));
console.log(`Chuỗi "${s2}" có phải là Palindrome không?`, isPalindrome(s2));
console.log(`Chuỗi "${s3}" có phải là Palindrome không?`, isPalindrome(s3));
