// Create a simple ATM menu (Balance Check, Deposit, Withdraw, Exit).
export{}

let balance = 5000, amount = 1000;
let choice: number = 3;
console.log("1. Balance  2. Deposit  3. Withdraw  4. Exit");
switch(choice)
{
    case 1: console.log(balance);
    break;
    case 2:
         if(amount > 0)
    {
        balance += amount;
        console.log(balance);
    }
    else
    {
        console.log("Invalid amount");
    }
    break;
    case 3:
         if(amount > 0 && amount <= balance)
    {
        balance -= amount;
        console.log(balance);
    }
    
    else
    {
        console.log("Invalid amount or insufficient balance");
    }
    break;
    
    case 4: 
    console.log("Exit");
    break;

    default:
         console.log("Invalid choice");
}
