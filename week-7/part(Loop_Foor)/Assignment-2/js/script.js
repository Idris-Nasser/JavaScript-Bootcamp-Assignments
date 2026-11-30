let start = 10;
let end = 0;
let stop = 3;

// Output
// 10
// 09
// 08
// 07
// 06
// 05
// 04
// 03

//  Solution

for (let i = start; i >= 0; i--) {
    if (i < start) {
        console.log(`${end}${i}`);
        if (i === stop) break;
    }
    else {
        console.log(`${i}`)
    }
        
}