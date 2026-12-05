// Create a menu-driven program for selecting food items.
export{}
let choice: number = 2;
console.log("1. Pizza  2. Burger  3. Sandwich");
switch(choice)
{
    case 1:
         console.log("Pizza - Rs. 150");
    break;

    case 2:
         console.log("Burger - Rs. 80");
    break;

    case 3:
         console.log("Sandwich - Rs. 60");
    break;
    
    default: console.log("Invalid choice");
}
