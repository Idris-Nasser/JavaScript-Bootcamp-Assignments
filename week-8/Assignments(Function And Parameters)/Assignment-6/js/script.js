function multiply(...value) {
    let result = 1;
    for (let count = 0; count < value.length; count++) {

        if (typeof value[count] === "number") {
            result *= Math.trunc(value[count]);

        } else {
            continue;
        }
    }

    return console.log(result);
}

multiply(10, 20); // 200
multiply("A", 10, 30); // 300
multiply(100.5, 10, "B"); // 1000
