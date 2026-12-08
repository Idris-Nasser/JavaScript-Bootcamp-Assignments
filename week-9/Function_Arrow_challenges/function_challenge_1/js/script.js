
// Challege is :
// [1] One Statement in Function 
// [2] Convert to Arrow Function
// [3] Print the output [Arguments May Change]

// Solution :

// let names = function (...names) {
//     //parameter
//     return `String [${names.join("], [")}] => Done !` ;
// }

// console.log(names("Osama", "Mohammed", "Ali", "Ibrahim"));
// Out put must be:  String [Osama], [Mohammed], [Ali], [Ibrahim] => Done !


// Arrow Function:
let names =  (...names) => `String [${names.join("], [")}] => Done !` ;


console.log(names("Osama", "Mohammed", "Ali", "Ibrahim"));
// Out put must be:  String [Osama], [Mohammed], [Ali], [Ibrahim] => Done !