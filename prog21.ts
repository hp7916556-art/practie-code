// Check whether a student qualifies for admission based on marks in three subjects.
export{}

let a = 70, b = 65, c = 80;
if(a >= 35 && b >= 35 && c >= 35 && (a+b+c)/3 >= 60)
{
    console.log("Eligible for admission");
}
else
{
    console.log("Not eligible");
}
