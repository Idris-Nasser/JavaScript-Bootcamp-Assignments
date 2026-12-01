function ageInTime(theAge) {
    if (theAge > 0 && theAge < 100) {
        let Months = theAge * 12;
        let days = Months * 24;
        let hours = days * 60;
        let minutes = hours * 60;
        let seconds = minutes * 60;

        console.log(`Your Age is: ${theAge}`)
        console.log(`Month => ${Months} Months`)
        console.log(`Day => ${days} Days`)
        console.log(`Hour => ${hours} Hours`)
        console.log(`Minute => ${minutes} Minutes`)
        console.log(`Secod => ${seconds} Seconds`)
    } else {
        console.log("Age Out Of Range");
    }
}

// Needed Output
ageInTime(110); // Age Out Of Range
ageInTime(38); // Months Example => 456 Months