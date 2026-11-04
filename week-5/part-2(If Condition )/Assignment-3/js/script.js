let num1 = 10;
let num2 = 30;
let num3 = "30";

if (num3 > num1 && typeof num3 != typeof num2) {
    console.log("30 Is larger than 10 and type string Not the same type as number")
} else if (num3 > num1 && num3 == num2 && typeof num3 != typeof num2) {
    console.log("30 Is larger than 10 and value is the same as 30 and Type string not the same type as number");
} else if (num3 !== num1 && typeof num3 != typeof num2) {
    console.log("{num3} Value and Type Is Not the same as {num1} and type is not the same as {num2}");
}