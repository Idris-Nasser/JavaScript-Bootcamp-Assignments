let start = 0;
let mix = [1, 2, 3, "A", "B", "C", 4];

// To Print just Number with out number 1
for (let i = start; i < mix.length; i++) {
    // To check Number 1 and skip it
    if (typeof(mix[i]) === "string" || mix[i] === start.toString().length) {
        continue;
    }
    console.log(mix[i]);
}