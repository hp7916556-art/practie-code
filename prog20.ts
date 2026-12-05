// Create an electricity bill calculator based on unit consumption.

let units = 150;
let bill = 0;
if(units < 0)
{
    console.log("Invalid units");
}
else
{
    if(units <= 100)
    {
        bill = units * 5;
    }
    else if(units <= 200)
    {
        bill = 100 * 5 + (units - 100) * 7;
    }
    else
    {
        bill = 100 * 5 + 100 * 7 + (units - 200) * 10;
    }
    console.log("Bill:", bill);
}
