function isPalindrome(str) {
  let cleanStr = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  let reversed = cleanStr.split("").reverse().join("");

  return cleanStr === reversed;
}

console.log(isPalindrome("racecar")); // true