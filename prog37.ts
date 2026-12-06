// Count the number of digits in a given number.



export{};

let n = 12345, count = 0;
n = Math.abs(n);
if(n == 0)
{
    count = 1;
}
while(n > 0)
{
    count++;
    n = Math.floor(n/10);
}
console.log("Digits:", count);
