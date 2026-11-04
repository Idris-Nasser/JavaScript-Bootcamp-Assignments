// String Challenge
// All Solution Must Be In One Chain


let a = "Elzero Web School";


// Incude This Methods In Your Solution [slice, charAt]
console.log(a.charAt(2).toUpperCase() + a.slice(3, 6)); // Zero

// 8 H
console.log(a.charAt(13).repeat(8).toUpperCase()); // HHHHHHHH

// Return Array
console.log(a.substring(0, 5).split(0, 5)); // [Elzero]

// Use Only "substr" Methode + Template Literals In Your Solution;
console.log(`${a.substring(0, 6)} ${a.substring(11, 17)}`); // Elzero School

// Solution Must Be Dynamic And String May Change
console.log(`${a.charAt(0).toLowerCase()}${a.slice(1, 16).toUpperCase()}${a.charAt(16)}`); // eLZERO WEB SCHOOl