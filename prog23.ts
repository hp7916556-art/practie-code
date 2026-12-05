// Create a calculator using switch (addition, subtraction, multiplication, division).
export{}
let a = 20, b = 5;
let op: string = "/";
switch(op)
{
    case "+": 
    console.log(a+b);
    break;

    case "-": 
    console.log(a-b);
    break;

    case "*":
    console.log(a*b);
    break;

    case "/": if(b != 0)
    {
        console.log(a/b);
    }
    else
    {
        console.log("Cannot divide by zero");
    }
    break;
    default: 
    console.log("Invalid operator");
}
