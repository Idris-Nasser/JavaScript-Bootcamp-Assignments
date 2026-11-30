let friends = ["Ahmed", "Sayed", "Eman", "Mahmoud", "Ameer", "Osama", "Sameh"];
let letter = "a";

// Output
// "1 => Sayed"
// "2 => Eman"
// "3 => Mahmoud"
// "4 => Osama"
// "5 => Sameh"
let count = letter.length-1;
for (let i = letter.length-1; i < friends.length; i++) {
    if (friends[i].charAt(letter.length -1) === letter.toUpperCase()) continue;
    count++;
    console.log(`${count} => ${friends[count]}`)
    
}