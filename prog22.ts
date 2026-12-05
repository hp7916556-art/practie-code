// Create a shopping discount calculator based on purchase amount.
export{}


let amount = 2500;
let discount = 0;
if(amount >= 5000)
{
    discount = amount * 0.20;
}
else if(amount >= 2000)
{
    discount = amount * 0.10;
}
else if(amount >= 1000)
{
    discount = amount * 0.05;
}
console.log("Discount:", discount);
console.log("Final amount:", amount - discount);
