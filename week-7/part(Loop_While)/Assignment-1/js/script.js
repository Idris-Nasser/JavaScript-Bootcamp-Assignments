let friends = ["Ahmed", "Saif", "Ammar", 1, 2, "Mohanad", "Azzam"];
let index = 0;
let counter = 0;

// Output :
// "1- Saif"
// "2- Mohanad"

// solution 
let firstLetter = friends[index][index];
let firstChartIndex = index;

while (index < friends.length) {
    
    if (typeof (friends[index]) !== "string" || friends[index][firstChartIndex] === firstLetter) {
        index++;
        continue;
    }
    counter++
    console.log(`${counter}-${friends[index]}`);
    index++
}