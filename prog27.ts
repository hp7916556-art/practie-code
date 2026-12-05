// Create a grade display system using switch.
export{}
let grade: string = "B";
switch(grade.toUpperCase())
{
    case "A":
         console.log("Excellent");
    break;

    case "B": 
    console.log("Very Good");
    break;

    case "C":
         console.log("Good");
    break;

    case "D":
         console.log("Pass");
    break;

    case "F": 
    console.log("Fail");
    break;
    
    default:
         console.log("Invalid grade");
}
