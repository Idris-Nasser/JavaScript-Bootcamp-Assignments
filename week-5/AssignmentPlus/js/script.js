// If Challenge


let a = 10;

// Applay Ternary If Syntax
a < 10 ? console.log(10) : a <= 10 && a <= 40 ? console.log("10 To 40") : a > 40 ? console.log("Larger Than 40") : console.log("Unknown")


// Applay Ternary If Syntax

let st = "Elzero Web School";

(st.length * 2).toString() === "34" ? console.log("Good") : console.log("False");

// W Poition May Change
st.charAt((st.toLowerCase()).indexOf("w")).toLowerCase() === "w" ? console.log("Good") : console.log("False");

st !== "string" ? console.log("Good") : console.log("False");

typeof (parseInt(st)) === "number" ? console.log("Good") : console.log("False");

(st.slice(0, 6)).repeat(2) === "ElzeroElzero" ? console.log("Good") : console.log("False");
