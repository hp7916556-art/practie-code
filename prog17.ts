// Create a calculator for addition, subtraction, multiplication and division.
export
let a = 20;
let b = 5;
let op: string = "+";
if(op == "+")
{
    console.log(a + b);
}
else if(op == "-")
{
    console.log(a - b);
}
else if(op == "*")
{
    console.log(a * b);
}
else if(op == "/")
{
    if(b != 0)
    {
        console.log(a / b);
    }
    else
    {
        console.log("Cannot divide by zero");
    }
}
else
{
    console.log("Invalid operator");
}
