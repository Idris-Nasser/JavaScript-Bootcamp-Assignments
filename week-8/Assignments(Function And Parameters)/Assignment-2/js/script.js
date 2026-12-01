function calculate(firstNum = "", secondNum = "", operation = "add") {

    // Create Element
    let mainDiv = document.createElement("div");
    let resultP = document.createElement("p");

    // Check input
    if (firstNum === "" || secondNum === "") {
        console.log("Second Number Not Found");
    } else {
        switch (operation) {
            case "add":
                resultP.textContent = firstNum + secondNum;
                break;
            case "subtract":
                resultP.textContent = firstNum - secondNum;
                break;
            case "multiply":
                resultP.textContent = firstNum * secondNum;
                break;
            default:
                resultP.textContent = firstNum + secondNum;
                break;
        }
    }




    mainDiv.appendChild(resultP);
    document.body.appendChild(mainDiv);
}

// Needed Output
calculate(20); // Second Number Not Found
calculate(20, 30); // 50
calculate(20, 30, 'add'); // 50
calculate(20, 30, 'subtract'); // -10
calculate(20, 30, 'multiply'); // 600