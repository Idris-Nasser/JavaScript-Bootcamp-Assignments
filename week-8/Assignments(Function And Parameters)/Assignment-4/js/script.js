function showInfo(...info) {
    let mainDiv = document.createElement('div');
    let welcomeH2 = document.createElement('h2');
    let ageP = document.createElement('p');
    let rateP = document.createElement('p');

    // Default Value 
    welcomeH2.textContent = "Welcome Un";
    ageP.textContent = "Your age is: Un";
    rateP.textContent = "Un";

    if (info.length > 0) {
        for (let inf = 0; inf < info.length; inf++) {
            if (typeof info[inf] === 'string') {
                welcomeH2.textContent = `Welcome ${info[inf]}`
            } else if (typeof info[inf] === 'number') {
                ageP.textContent = `Your age is: ${info[inf]}`
            } else if (typeof info[inf] === 'boolean') {
                (info[inf]) ? rateP.textContent = "You Are Available For Hire" : rateP.textContent = "You Are Not Available For Hire";
            }
        }
    }
    
    mainDiv.appendChild(welcomeH2);
    mainDiv.appendChild(ageP);
    mainDiv.appendChild(rateP);

    document.body.appendChild(mainDiv);
}

// Needed Output
showInfo("Idris", 25, true); // "Hello Idris, Your Age Is 38, You Are Available For Hire"
showInfo(25, "Idris", true); // "Hello Idris, Your Age Is 38, You Are Available For Hire"
showInfo(true, 25, "Idris"); // "Hello Idris, Your Age Is 38, You Are Available For Hire"
showInfo(false, "Idris", 25); // "Hello Idris, Your Age Is 38, You Are Not Available For Hire"