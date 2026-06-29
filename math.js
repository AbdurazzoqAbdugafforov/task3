function isPalindrome(n) {
  let arr = [];

  while (n > 0) {
    arr.push(n % 10);
    n = Math.floor(n / 10);
  }

  for (let i = 0; i < arr.length / 2; i++) {
    if (arr[i] !== arr[arr.length - 1 - i]) {
      return false;
    }
  }

  return true;
}

console.log(isPalindrome(123321));
console.log(isPalindrome(121));
console.log(isPalindrome(123));
console.log(isPalindrome(43));
