function specialMix(...data) {
    let sum = 0; // لجمع الارقام المدخلة
    let foundNumber = false; // لتمييز غياب الأرقام بدقة عن حالة وجود أرقام مجموعها صفر
    for(let count = 0; count < data.length; count++) {
        let item = parseInt(data[count]);
        if (isNaN(item)) {
            continue;
        }else {
            sum += item;
            foundNumber = true;
        }
    } 

    if (!foundNumber) return "All Is Strings";
    else return sum;
}

console.log(specialMix("10kmal", 20, 30)); // 60
console.log(specialMix("10Test", "Testing", "20Cool")); // 30
console.log(specialMix("Testing", "10Testing", "40Cool")); // 50
console.log(specialMix("Test", "Cool", "Test")); // All Is Strings