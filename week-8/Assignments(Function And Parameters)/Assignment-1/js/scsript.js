function sayHello(theName, theGender = "") {
  
    let mainDiv = document.createElement("div");
    let messageP= document.createElement("p");

    if (theGender != "") {
        if (theGender === "Male") {
            messageP.textContent = `Hello ${theGender} ${theName}`;
        }else if (theGender === "Female") {
            messageP.textContent = `Hello ${theGender} ${theName}`;
        }
    } else {
            messageP.textContent = `Hello ${theName}`;
    }

    mainDiv.appendChild(messageP);
    document.body.appendChild(mainDiv);

}

// Needed Output
sayHello("Osama", "Male"); // "Hello Mr Osama"
sayHello("Eman", "Female"); // "Hello Miss Eman"
sayHello("Sameh"); // "Hello Sameh"