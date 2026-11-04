// The Order You Need To Get First Letter Of String By 5 Way .. With Out repeat Solution .

// Solution
let userName = "Elzero";

console.log(userName.substring(0, 1).toLowerCase()); // e
console.log(userName.charAt(0).toLowerCase()); // e
console.log(userName.slice(0, 1).toLowerCase()); // e
console.log(userName[0].toLowerCase()); // e
console.log((userName.at(0).toLowerCase()).repeat(3)); // eee