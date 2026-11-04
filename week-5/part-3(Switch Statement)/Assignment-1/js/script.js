let day = "   friday  ";
// You Need To Remove Spaces And Make First Letter Capital => Friday

// Solution
let dayWithOutSpace = day.trim();
let firstCharacter = dayWithOutSpace.charAt(0).toUpperCase()
let remainingLetter = dayWithOutSpace.slice(1);
let capitalizedWord = firstCharacter + remainingLetter;

switch (capitalizedWord) {
    case "Friday":
    case "Saturday":
    case "Sunday":
        console.log("No Appointments Available");
        break;
    case "Monday":
    case "Thursday":
        console.log("From 10:00 AM To 5:00 PM");
        break;
    case "Tuesday":
        console.log("From 10:00 AM To 6:00 PM");
        break;
    case "Wednesday":
        console.log("From 10:00 AM To 7:00 PM");
        break;
    default:
        console.log("It's Not A Valid Day");
        break;
}