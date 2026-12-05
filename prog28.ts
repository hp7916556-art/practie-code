// Create an interest bill calculator using switch.
export{}

let principal = 10000, rate = 5, years = 2;
let choice: number = 1;
switch(choice)
{
    case 1:
         console.log("Simple interest:", principal * rate * years / 100);
    break;


    case 2:
        console.log("Compound interest:", (principal * Math.pow(1 + rate/100, years) - principal).toFixed(2));
    break;
    
    default:
         console.log("Invalid choice");
}
