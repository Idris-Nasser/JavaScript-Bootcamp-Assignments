function showInfo(us = "Un", ag = "Un", rt = 0, show = "yes", ...sk) {
    let mainDiv = document.createElement('div');
    let welcomeH2 = document.createElement('h2');
    welcomeH2.textContent = `Welcome ${us}`;
    let ageP = document.createElement('p');
    ageP.textContent = `Age: ${ag}`;
    let rateP = document.createElement('p');
    rateP.textContent = `Hour rate: $${rt}`;

    mainDiv.appendChild(welcomeH2);
    mainDiv.appendChild(ageP);
    mainDiv.appendChild(rateP);

    let skillsP = document.createElement('p');

    if (show === "yes") {
        if (sk.length > 0) {
            skillsP.textContent = `Skills: ${sk.join(" | ")}`;
        }
        else {
            skillsP.textContent = `Skills: No skills`;
        }
    }
    else {
        skillsP.textContent = `Skills: Hidden`;
    }
    
    mainDiv.appendChild(skillsP);

    document.body.appendChild(mainDiv);
}

showInfo("Idris", 25, 20,"yes", "HTML", "CSS", "JAVASCRIPT", "FRONTEND DEVELOPER");