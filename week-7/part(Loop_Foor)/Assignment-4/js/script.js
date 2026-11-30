let index = 10;
let jump = 2;

// Solution
for (;;) {
    if (index > jump) {
        console.log(index)
    }
    index -= jump;
    if (index < jump) break;
}

// Output
/* 
    10
    8
    6
    4
*/