// Loop challenge

let myAdmins = ["Ahmed", "Osama", "Idris", "Stop", "Samera"];
let myEmployees = ["Amgad", "Ieman", "Ameer", "Omar", "Othman", "Amany", "Ibrahim"];

let myAdminWithoutStop = [];

for (let i = 0; i < myAdmins.length; i++) {
    if (myAdmins[i] === "Stop") {
        break;
    }
    myAdminWithoutStop.push(myAdmins[i]);
}

document.write(`<div>We Have ${myAdminWithoutStop.length} Admins</div> <hr>`);

for (let i = 0; i < myAdminWithoutStop.length; i++) {
    document.write(`<div>`)
    document.write(`The admin for team ${i + 1} Is ${myAdminWithoutStop[i]}`)
    document.write(`<h3>Team Members:</h3>`)
    for (let j = 0; j < myEmployees.length; j++) {

        if (myEmployees[j].charAt(0) !== myAdminWithoutStop[i].charAt(0)) {

            continue;
        }
        document.write(`<p>${myEmployees[j]}</p>`);
    }
    document.write(`</div><hr>`);
}
