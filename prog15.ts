// Create a grade calculator (A, B, C, D, Fail) based on marks.
let marks = 75;
if(marks < 0 || marks > 100)
{
    console.log("Invalid marks");
}
else if(marks >= 80)
{
    console.log("A");
}
else if(marks >= 60)
{
    console.log("B");
}
else if(marks >= 50)
{
    console.log("C");
}
else if(marks >= 35)
{
    console.log("D");
}
else
{
    console.log("Fail");
}
