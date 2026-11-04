let num1 = 9;
let str = "9";
let str2 = "20";

if (num1 == str) {
    console.log(`{num1} Is the same value as {str}`);
}
if (num1 !== str) {
    console.log("{num1} Is the same value as {str} But not the same type");
}
if (num1 != str2) {
    console.log("{num1} Is not the same value Or the same type as {str2}");
}
if (str !== str2) {
    console.log("{str} Is the same type as {str2} But not the same value");
}